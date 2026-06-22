import { Request, Response } from 'express';
import Service from '../models/Service';

export const createService = async (req: Request, res: Response) => {
  try {
    const {
      name,
      description,
      category,
      features,
      pricing,
      deliveryTime,
      technologies,
      image,
      isActive = true,
    } = req.body;

    const service = await Service.create({
      name,
      description,
      category,
      features,
      pricing,
      deliveryTime,
      technologies,
      image,
      isActive,
    });

    return res.status(201).json({
      status: 'success',
      message: 'Service created successfully',
      data: {
        service,
      },
    });
  } catch (error: any) {
    console.error('Create service error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to create service',
      error: error.message,
    });
  }
};

export const getServices = async (req: Request, res: Response) => {
  try {
    const { page = 1, limit = 10, category, isActive, search } = req.query;

    const filter: any = {};
    
    if (category) {
      filter.category = category;
    }
    
    if (isActive !== undefined) {
      filter.isActive = isActive === 'true';
    }
    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
      ];
    }

    const services = await Service.find(filter)
      .sort({ createdAt: -1 })
      .limit(Number(limit) * 1)
      .skip((Number(page) - 1) * Number(limit));

    const total = await Service.countDocuments(filter);

    return res.json({
      status: 'success',
      data: {
        services,
        pagination: {
          current: Number(page),
          pages: Math.ceil(total / Number(limit)),
          total,
        },
      },
    });
  } catch (error: any) {
    console.error('Get services error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch services',
      error: error.message,
    });
  }
};

export const getServiceById = async (req: Request, res: Response) => {
  try {
    const { serviceId } = req.params;

    const service = await Service.findById(serviceId);

    if (!service) {
      return res.status(404).json({
        status: 'error',
        message: 'Service not found',
      });
    }

    return res.json({
      status: 'success',
      data: {
        service,
      },
    });
  } catch (error: any) {
    console.error('Get service by ID error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch service',
      error: error.message,
    });
  }
};

export const updateService = async (req: Request, res: Response) => {
  try {
    const { serviceId } = req.params;
    const updateData = req.body;

    const service = await Service.findByIdAndUpdate(
      serviceId,
      updateData,
      { new: true, runValidators: true }
    );

    if (!service) {
      return res.status(404).json({
        status: 'error',
        message: 'Service not found',
      });
    }

    return res.json({
      status: 'success',
      message: 'Service updated successfully',
      data: {
        service,
      },
    });
  } catch (error: any) {
    console.error('Update service error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to update service',
      error: error.message,
    });
  }
};

export const deleteService = async (req: Request, res: Response) => {
  try {
    const { serviceId } = req.params;

    const service = await Service.findByIdAndDelete(serviceId);

    if (!service) {
      return res.status(404).json({
        status: 'error',
        message: 'Service not found',
      });
    }

    return res.json({
      status: 'success',
      message: 'Service deleted successfully',
    });
  } catch (error: any) {
    console.error('Delete service error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to delete service',
      error: error.message,
    });
  }
};

export const toggleServiceStatus = async (req: Request, res: Response) => {
  try {
    const { serviceId } = req.params;

    const service = await Service.findById(serviceId);

    if (!service) {
      return res.status(404).json({
        status: 'error',
        message: 'Service not found',
      });
    }

    service.isActive = !service.isActive;
    await service.save();

    return res.json({
      status: 'success',
      message: `Service ${service.isActive ? 'activated' : 'deactivated'} successfully`,
      data: {
        service,
      },
    });
  } catch (error: any) {
    console.error('Toggle service status error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to toggle service status',
      error: error.message,
    });
  }
};

export const getServiceCategories = async (_req: Request, res: Response) => {
  try {
    const categories = await Service.distinct('category', { isActive: true });

    return res.json({
      status: 'success',
      data: {
        categories,
      },
    });
  } catch (error: any) {
    console.error('Get service categories error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch service categories',
      error: error.message,
    });
  }
};

export const getFeaturedServices = async (_req: Request, res: Response) => {
  try {
    const featuredServices = await Service.find({ 
      isActive: true,
      isFeatured: true 
    }).limit(8);

    return res.json({
      status: 'success',
      data: {
        services: featuredServices,
      },
    });
  } catch (error: any) {
    console.error('Get featured services error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch featured services',
      error: error.message,
    });
  }
};