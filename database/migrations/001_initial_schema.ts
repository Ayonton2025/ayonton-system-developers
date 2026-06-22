import { Db } from 'mongodb';
import { logger, migrationLogger } from '../utils/logger'; // FIXED: Changed import path

export const up = async (db: Db): Promise<void> => {
  try {
    migrationLogger.start('001_initial_schema'); // FIXED: Using migrationLogger

    // Create Users collection
    await db.createCollection('users', {
      validator: {
        $jsonSchema: {
          bsonType: 'object',
          required: ['name', 'email', 'password', 'role'],
          properties: {
            name: {
              bsonType: 'string',
              description: 'must be a string and is required'
            },
            email: {
              bsonType: 'string',
              pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
              description: 'must be a valid email and is required'
            },
            password: {
              bsonType: 'string',
              minLength: 6,
              description: 'must be a string of minimum length 6 and is required'
            },
            role: {
              enum: ['client', 'admin', 'developer'],
              description: 'must be one of client, admin, or developer and is required'
            },
            isActive: {
              bsonType: 'bool',
              description: 'must be a boolean'
            },
            lastLogin: {
              bsonType: 'date',
              description: 'must be a date'
            }
          }
        }
      }
    });

    // Create indexes for Users
    await db.collection('users').createIndex({ email: 1 }, { unique: true });
    await db.collection('users').createIndex({ role: 1 });
    await db.collection('users').createIndex({ createdAt: 1 });

    // Create Projects collection
    await db.createCollection('projects', {
      validator: {
        $jsonSchema: {
          bsonType: 'object',
          required: ['title', 'description', 'client', 'status'],
          properties: {
            title: {
              bsonType: 'string',
              description: 'must be a string and is required'
            },
            description: {
              bsonType: 'string',
              description: 'must be a string and is required'
            },
            client: {
              bsonType: 'object',
              required: ['userId', 'name', 'email'],
              properties: {
                userId: {
                  bsonType: 'objectId',
                  description: 'must be an objectId and is required'
                },
                name: {
                  bsonType: 'string',
                  description: 'must be a string and is required'
                },
                email: {
                  bsonType: 'string',
                  description: 'must be a string and is required'
                }
              }
            },
            status: {
              enum: ['draft', 'active', 'completed', 'on-hold'],
              description: 'must be one of draft, active, completed, or on-hold and is required'
            },
            budget: {
              bsonType: 'object',
              properties: {
                amount: {
                  bsonType: 'number',
                  minimum: 0,
                  description: 'must be a positive number'
                },
                currency: {
                  bsonType: 'string',
                  description: 'must be a string'
                }
              }
            }
          }
        }
      }
    });

    // Create indexes for Projects
    await db.collection('projects').createIndex({ 'client.userId': 1 });
    await db.collection('projects').createIndex({ status: 1 });
    await db.collection('projects').createIndex({ createdAt: 1 });

    // Create Payments collection
    await db.createCollection('payments', {
      validator: {
        $jsonSchema: {
          bsonType: 'object',
          required: ['user', 'amount', 'currency', 'paymentMethod', 'status', 'provider'],
          properties: {
            user: {
              bsonType: 'objectId',
              description: 'must be an objectId and is required'
            },
            amount: {
              bsonType: 'number',
              minimum: 0,
              description: 'must be a positive number and is required'
            },
            currency: {
              bsonType: 'string',
              description: 'must be a string and is required'
            },
            status: {
              enum: ['pending', 'completed', 'failed', 'refunded'],
              description: 'must be one of pending, completed, failed, or refunded and is required'
            },
            provider: {
              enum: ['paystack', 'stripe', 'flutterwave', 'paypal'],
              description: 'must be one of paystack, stripe, flutterwave, or paypal and is required'
            }
          }
        }
      }
    });

    // Create indexes for Payments
    await db.collection('payments').createIndex({ user: 1 });
    await db.collection('payments').createIndex({ status: 1 });
    await db.collection('payments').createIndex({ providerReference: 1 }, { unique: true, sparse: true });
    await db.collection('payments').createIndex({ createdAt: 1 });

    // Create Services collection
    await db.createCollection('services', {
      validator: {
        $jsonSchema: {
          bsonType: 'object',
          required: ['name', 'description', 'category', 'pricing', 'deliveryTime'],
          properties: {
            name: {
              bsonType: 'string',
              description: 'must be a string and is required'
            },
            description: {
              bsonType: 'string',
              description: 'must be a string and is required'
            },
            category: {
              bsonType: 'string',
              description: 'must be a string and is required'
            },
            isActive: {
              bsonType: 'bool',
              description: 'must be a boolean'
            },
            isFeatured: {
              bsonType: 'bool',
              description: 'must be a boolean'
            }
          }
        }
      }
    });

    // Create indexes for Services
    await db.collection('services').createIndex({ category: 1 });
    await db.collection('services').createIndex({ isActive: 1 });
    await db.collection('services').createIndex({ isFeatured: 1 });

    // Create Invoices collection
    await db.createCollection('invoices', {
      validator: {
        $jsonSchema: {
          bsonType: 'object',
          required: ['invoiceNumber', 'client', 'items', 'total', 'status'],
          properties: {
            invoiceNumber: {
              bsonType: 'string',
              description: 'must be a string and is required'
            },
            client: {
              bsonType: 'objectId',
              description: 'must be an objectId and is required'
            },
            total: {
              bsonType: 'number',
              minimum: 0,
              description: 'must be a positive number and is required'
            },
            status: {
              enum: ['pending', 'paid', 'overdue', 'cancelled'],
              description: 'must be one of pending, paid, overdue, or cancelled and is required'
            }
          }
        }
      }
    });

    // Create indexes for Invoices
    await db.collection('invoices').createIndex({ invoiceNumber: 1 }, { unique: true });
    await db.collection('invoices').createIndex({ client: 1 });
    await db.collection('invoices').createIndex({ status: 1 });
    await db.collection('invoices').createIndex({ dueDate: 1 });

    migrationLogger.success('001_initial_schema'); // FIXED: Using migrationLogger
  } catch (error) {
    migrationLogger.error('001_initial_schema', error); // FIXED: Using migrationLogger
    throw error;
  }
};

export const down = async (db: Db): Promise<void> => {
  try {
    migrationLogger.start('Rolling back 001_initial_schema'); // FIXED: Using migrationLogger

    await db.collection('users').drop();
    await db.collection('projects').drop();
    await db.collection('payments').drop();
    await db.collection('services').drop();
    await db.collection('invoices').drop();

    migrationLogger.success('Rollback 001_initial_schema completed'); // FIXED: Using migrationLogger
  } catch (error) {
    migrationLogger.error('Rollback 001_initial_schema failed', error); // FIXED: Using migrationLogger
    throw error;
  }
};