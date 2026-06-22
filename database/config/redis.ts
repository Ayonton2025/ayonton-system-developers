// C:\Users\User\Documents\ayonton-system-developers\database\config\redis.ts

class RedisClient {
  private static instance: RedisClient;
  private client: any;
  private isConnected: boolean = false;

  private constructor() {}

  public static getInstance(): RedisClient {
    if (!RedisClient.instance) {
      RedisClient.instance = new RedisClient();
    }
    return RedisClient.instance;
  }

  public async connect(): Promise<void> {
    if (this.isConnected && this.client) {
      return;
    }

    try {
      console.log('⚠️ Redis not configured - using in-memory cache');
      this.isConnected = true;
    } catch (error) {
      console.error('Failed to setup cache:', error);
      this.isConnected = false;
    }
  }

  public async disconnect(): Promise<void> {
    this.isConnected = false;
    console.log('✅ Cache system disconnected');
  }

  public getClient(): any {
    return null;
  }

  public isRedisConnected(): boolean {
    return this.isConnected;
  }

  // In-memory cache simulation
  private memoryCache = new Map<string, { value: any; expiry: number }>();

  public async set(key: string, value: any, expireInSeconds?: number): Promise<void> {
    try {
      const expiry = expireInSeconds ? Date.now() + (expireInSeconds * 1000) : 0;
      this.memoryCache.set(key, { value, expiry });
    } catch (error) {
      console.error('Cache set error:', error);
    }
  }

  public async get<T>(key: string): Promise<T | null> {
    try {
      const cached = this.memoryCache.get(key);
      if (!cached) return null;
      
      // Check if expired
      if (cached.expiry && cached.expiry < Date.now()) {
        this.memoryCache.delete(key);
        return null;
      }
      
      return cached.value as T;
    } catch (error) {
      console.error('Cache get error:', error);
      return null;
    }
  }

  public async del(key: string): Promise<void> {
    try {
      this.memoryCache.delete(key);
    } catch (error) {
      console.error('Cache delete error:', error);
    }
  }

  public async exists(key: string): Promise<boolean> {
    return this.memoryCache.has(key);
  }

  public async keys(pattern: string): Promise<string[]> {
    const keys: string[] = [];
    for (const key of this.memoryCache.keys()) {
      if (key.includes(pattern)) {
        keys.push(key);
      }
    }
    return keys;
  }

  public async flushAll(): Promise<void> {
    this.memoryCache.clear();
    console.log('Cache flushed');
  }

  public async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    return {
      status: 'healthy',
      latency: Date.now() - start
    };
  }
}

export default RedisClient.getInstance();