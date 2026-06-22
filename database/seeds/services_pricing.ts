import { Db } from 'mongodb';
import { logger, seedLogger } from '../utils/logger';
import { SERVICE_PACKAGES, ADDON_SERVICES, MAINTENANCE_PLANS } from '../../backend/utils/pricingService';

/**
 * Seed Services and Pricing Data
 * Populates the database with predefined service packages and add-ons
 */
export const seedServices = async (db: Db): Promise<void> => {
  try {
    seedLogger.start('services_pricing_data');

    // Get collections
    const servicesCollection = db.collection('services');

    // Clear existing services (optional - comment out to preserve)
    await servicesCollection.deleteMany({});
    logger.info('🗑️ Cleared existing services');

    // Convert pricing data to MongoDB documents
    const serviceDocuments = SERVICE_PACKAGES.map((pkg: any) => ({
      name: pkg.name,
      description: pkg.description,
      category: pkg.category,
      features: pkg.features,
      pricing: {
        type: pkg.tier === 'starter' ? 'fixed' : 'fixed',
        amount: pkg.basePrice,
        currency: 'KES',
        customPricing: pkg.tier === 'enterprise',
      },
      deliveryTime: `${pkg.deliveryDays} days`,
      technologies: pkg.technologies || [],
      image: pkg.image || '/images/services/default.jpg',
      isActive: true,
      isFeatured: pkg.isPopular || false,
      metadata: {
        packageId: pkg.id,
        tier: pkg.tier,
        deliveryDays: pkg.deliveryDays,
      },
      createdAt: new Date(),
      updatedAt: new Date(),
    }));

    if (serviceDocuments.length > 0) {
      const result = await servicesCollection.insertMany(serviceDocuments);
      logger.info(
        `✅ Seeded ${result.insertedCount} service packages`
      );
    }

    // Seed add-on services
    const addonsCollection = db.collection('addons');
    await addonsCollection.deleteMany({});

    const addonDocuments = ADDON_SERVICES.map((addon: any) => ({
      name: addon.name,
      description: addon.description,
      category: addon.category,
      pricing: {
        type: 'fixed',
        amount: addon.basePrice,
        currency: 'KES',
      },
      isActive: true,
      metadata: {
        addonId: addon.id,
      },
      createdAt: new Date(),
      updatedAt: new Date(),
    }));

    if (addonDocuments.length > 0) {
      const result = await addonsCollection.insertMany(addonDocuments);
      logger.info(`✅ Seeded ${result.insertedCount} add-on services`);
    }

    // Seed maintenance plans
    const maintenanceCollection = db.collection('maintenance_plans');
    await maintenanceCollection.deleteMany({});

    const maintenanceDocuments = MAINTENANCE_PLANS.map((plan: any) => ({
      name: plan.name,
      description: plan.description,
      pricing: {
        type: 'fixed',
        amount: plan.basePrice,
        currency: 'KES',
      },
      billingCycle: plan.billingCycle,
      isActive: true,
      metadata: {
        planId: plan.id,
      },
      createdAt: new Date(),
      updatedAt: new Date(),
    }));

    if (maintenanceDocuments.length > 0) {
      const result = await maintenanceCollection.insertMany(maintenanceDocuments);
      logger.info(
        `✅ Seeded ${result.insertedCount} maintenance plans`
      );
    }

    seedLogger.success('services_pricing_data');
  } catch (error) {
    seedLogger.error('services_pricing_data', error);
    throw error;
  }
};

export default { seedServices };
