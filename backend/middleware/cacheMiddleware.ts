import { Request, Response, NextFunction } from 'express';
import { createClient } from 'redis'; // ✅ Correct import for Redis v4+

let redisClient: ReturnType<typeof createClient> | null = null;
const memoryCache = new Map<string, { data: string; expiry: number }>();

export const initializeRedis = async (): Promise<void> => {
  if (!process.env.REDIS_URL) {
    console.warn('REDIS_URL not provided, using in-memory cache');
    return;
  }

  try {
    redisClient = createClient({
      url: process.env.REDIS_URL,
    });

    redisClient.on('error', (err: unknown) => {
      console.error('Redis error:', err);
    });

    await redisClient.connect();
    console.log('✅ Redis connected successfully');
  } catch (error) {
    console.error('Failed to connect to Redis:', error);
    redisClient = null; // Ensure fallback to memory
  }
};

// ... rest of your middleware remains the same ...
// But with one small fix in the cache logic:

const generateCacheKey = (req: Request): string => {
  const keyParts = [
    req.originalUrl,
    JSON.stringify(req.query),
    req.headers['accept-language'] || '',
    req.headers['user-agent'] || '',
  ];
  return `cache:${Buffer.from(keyParts.join('|')).toString('base64')}`;
};

export const cache = (duration: number = 300, keyGenerator?: (req: Request) => string) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (req.method !== 'GET') return next();
    if (req.user && !req.headers['x-cache-auth']) return next();

    const cacheKey = keyGenerator ? keyGenerator(req) : generateCacheKey(req);

    try {
      let cachedData: string | null = null;

      if (redisClient) {
        cachedData = await redisClient.get(cacheKey);
      } else {
        const entry = memoryCache.get(cacheKey);
        if (entry) {
          if (entry.expiry < Date.now()) {
            memoryCache.delete(cacheKey);
            cachedData = null;
          } else {
            cachedData = entry.data;
          }
        }
      }

      if (cachedData) {
        console.log('Cache hit for:', cacheKey);
        return res.json(JSON.parse(cachedData));
      }

      const originalJson = res.json;
      res.json = function (data: any) {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          const dataStr = JSON.stringify(data);
          if (redisClient) {
            redisClient.setEx(cacheKey, duration, dataStr).catch(console.error);
          } else {
            memoryCache.set(cacheKey, {
              data: dataStr,
              expiry: Date.now() + duration * 1000,
            });
            // Basic cleanup
            if (memoryCache.size > 1000) {
              for (const [key, value] of memoryCache.entries()) {
                if (value.expiry < Date.now()) memoryCache.delete(key);
              }
            }
          }
        }
        return originalJson.call(this, data);
      };

      next();
    } catch (error) {
      console.error('Cache error:', error);
      next();
    }
  };
};

// Keep your clearCache, invalidateCache, cachePatterns, getCacheStats, cacheHealthCheck as-is
// (they work fine once redisClient is properly initialized)

export const clearCache = (pattern: string) => {
  return async (_req: Request, _res: Response, next: NextFunction) => {
    try {
      if (redisClient) {
        const keys = await redisClient.keys(pattern);
        if (keys.length > 0) {
          await redisClient.del(keys);
        }
      } else {
        for (const key of memoryCache.keys()) {
          if (key.includes(pattern)) {
            memoryCache.delete(key);
          }
        }
      }
      next();
    } catch (error) {
      console.error('Clear cache error:', error);
      next();
    }
  };
};

export const invalidateCache = (patterns: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const originalJson = res.json;
    res.json = function (data: any) {
      if (req.method !== 'GET' && res.statusCode >= 200 && res.statusCode < 300) {
        setTimeout(async () => {
          try {
            if (redisClient) {
              for (const pattern of patterns) {
                const keys = await redisClient.keys(pattern);
                if (keys.length > 0) await redisClient.del(keys);
              }
            } else {
              for (const pattern of patterns) {
                for (const key of memoryCache.keys()) {
                  if (key.includes(pattern)) memoryCache.delete(key);
                }
              }
            }
          } catch (error) {
            console.error('Cache invalidation error:', error);
          }
        }, 0);
      }
      return originalJson.call(this, data);
    };
    next();
  };
};

export const cachePatterns = {
  users: 'cache:*/api/v1/users*',
  projects: 'cache:*/api/v1/projects*',
  services: 'cache:*/api/v1/services*',
  payments: 'cache:*/api/v1/payments*',
  invoices: 'cache:*/api/v1/invoices*',
};

export const getCacheStats = async (): Promise<any> => {
  try {
    if (redisClient) {
      const info = await redisClient.info();
      return {
        type: 'redis',
        info: info
          .split('\r\n')
          .filter(line => line.includes(':'))
          .reduce((acc: any, line: string) => {
            const [key, value] = line.split(':');
            if (key && value) acc[key] = value;
            return acc;
          }, {}),
      };
    } else {
      return {
        type: 'memory',
        size: memoryCache.size,
        keys: Array.from(memoryCache.keys()),
      };
    }
  } catch (error) {
    console.error('Get cache stats error:', error);
    return { type: 'unknown', error: (error as Error).message };
  }
};

export const cacheHealthCheck = async (): Promise<boolean> => {
  try {
    if (redisClient) {
      await redisClient.ping();
      return true;
    }
    return true;
  } catch (error) {
    console.error('Cache health check failed:', error);
    return false;
  }
};