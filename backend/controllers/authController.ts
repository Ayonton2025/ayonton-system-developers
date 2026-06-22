import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import User, { IUser } from '../models/User';
import { sendEmail } from '../utils/emailService';
import { logger } from '../middleware/loggingMiddleware';

const generateToken = (userId: string): string => {
  // Fix: Cast expiresIn to the correct type
  const expiresIn = process.env.JWT_EXPIRES_IN as any;
  return jwt.sign({ userId }, process.env.JWT_SECRET!, {
    expiresIn: expiresIn,
  });
};

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password, phone, company, role, profile, preferences } = req.body;

    // Log incoming request
    logger.info('Registration request received', {
      name,
      email,
      role,
      phone,
      company,
      hasProfile: !!profile,
      profileKeys: profile ? Object.keys(profile) : [],
    });

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      logger.warn('Registration failed - user already exists', { email });
      res.status(400).json({
        status: 'error',
        message: 'User already exists with this email',
      });
      return;
    }

    // Prepare profile data - accept either flat structure or nested profile object
    const profileData = profile || {
      phone: phone || undefined,
      company: company || undefined,
    };

    logger.info('Creating user with prepared data', {
      name,
      email,
      role,
      profileData,
    });

    // Create new user
    const user = await User.create({
      name,
      email,
      password,
      phone,
      company,
      role: role || 'client',
      profile: profileData,
      preferences: preferences || {
        notifications: true,
        emailUpdates: true,
        darkMode: false,
        language: 'en',
      },
    }) as IUser;

    // Generate token
    const token = generateToken(user._id.toString());

    logger.info('User created successfully', {
      userId: user._id,
      email: user.email,
      role: user.role,
    });

    // Send welcome email
    try {
      await sendEmail({
        to: email,
        subject: 'Welcome to Ayonton Systems',
        template: 'welcome',
        context: {
          name,
          company: 'Ayonton Systems',
        },
      });
      logger.info('Welcome email sent', { email });
    } catch (emailError) {
      logger.warn('Failed to send welcome email', { email, error: emailError });
      // Don't fail registration if email fails
    }

    logger.info('Registration successful - sending response', {
      userId: user._id,
      email: user.email,
    });

    res.status(201).json({
      status: 'success',
      message: 'User registered successfully',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          profile: user.profile,
        },
        token,
      },
    });
  } catch (error: any) {
    logger.error('Registration error', {
      error: error.message,
      stack: error.stack,
      errorCode: error.code,
      errorDetails: error.errors ? Object.keys(error.errors) : [],
    });
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: error.message,
    });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    // Check if user exists and password is correct
    const user = await User.findOne({ email }).select('+password') as IUser | null;
    if (!user || !(await user.comparePassword(password))) {
      res.status(401).json({
        status: 'error',
        message: 'Invalid email or password',
      });
      return;
    }

    // Check if user is active
    if (!user.isActive) {
      res.status(401).json({
        status: 'error',
        message: 'Account has been deactivated',
      });
      return;
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Generate token
    const token = generateToken(user._id.toString());

    res.json({
      status: 'success',
      message: 'Login successful',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          profile: user.profile,
          lastLogin: user.lastLogin,
        },
        token,
      },
    });
  } catch (error: any) {
    console.error('Login error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: error.message,
    });
  }
};

export const forgotPassword = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email }) as IUser | null;
    if (!user) {
      res.status(404).json({
        status: 'error',
        message: 'No user found with this email address',
      });
      return;
    }

    // Generate reset token
    const resetToken = jwt.sign(
      { userId: user._id.toString() },
      process.env.JWT_SECRET!,
      { expiresIn: '1h' }
    );

    // Send password reset email
    const resetUrl = `${process.env.CLIENT_URL}/reset-password?token=${resetToken}`;

    await sendEmail({
      to: email,
      subject: 'Password Reset Request - Ayonton Systems',
      template: 'password-reset',
      context: {
        name: user.name,
        resetUrl,
        company: 'Ayonton Systems',
      },
    });

    res.json({
      status: 'success',
      message: 'Password reset instructions sent to your email',
    });
  } catch (error: any) {
    console.error('Forgot password error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: error.message,
    });
  }
};

export const resetPassword = async (req: Request, res: Response): Promise<void> => {
  try {
    const { token, password } = req.body;

    // Verify token
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
    const user = await User.findById(decoded.userId) as IUser | null;

    if (!user) {
      res.status(400).json({
        status: 'error',
        message: 'Invalid or expired token',
      });
      return;
    }

    // Update password
    user.password = password;
    await user.save();

    // Send confirmation email
    await sendEmail({
      to: user.email,
      subject: 'Password Reset Successful - Ayonton Systems',
      template: 'password-reset-success',
      context: {
        name: user.name,
        company: 'Ayonton Systems',
      },
    });

    res.json({
      status: 'success',
      message: 'Password reset successfully',
    });
  } catch (error: any) {
    console.error('Reset password error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Invalid or expired token',
      error: error.message,
    });
  }
};

export const getProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.user!._id);
    
    if (!user) {
      res.status(404).json({
        status: 'error',
        message: 'User not found',
      });
      return;
    }
    
    res.json({
      status: 'success',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          profile: user.profile,
          preferences: user.preferences,
          lastLogin: user.lastLogin,
          createdAt: user.createdAt,
        },
      },
    });
  } catch (error: any) {
    console.error('Get profile error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: error.message,
    });
  }
};

export const updateProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, phone, company, position, preferences } = req.body;
    const userId = req.user!._id;

    const user = await User.findByIdAndUpdate(
      userId,
      {
        name,
        'profile.phone': phone,
        'profile.company': company,
        'profile.position': position,
        preferences,
      },
      { new: true, runValidators: true }
    );

    if (!user) {
      res.status(404).json({
        status: 'error',
        message: 'User not found',
      });
      return;
    }

    res.json({
      status: 'success',
      message: 'Profile updated successfully',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          profile: user.profile,
          preferences: user.preferences,
        },
      },
    });
  } catch (error: any) {
    console.error('Update profile error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: error.message,
    });
  }
};

export const changePassword = async (req: Request, res: Response): Promise<void> => {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.user!._id;

    const user = await User.findById(userId).select('+password');

    if (!user) {
      res.status(404).json({
        status: 'error',
        message: 'User not found',
      });
      return;
    }

    // Check current password
    if (!(await user.comparePassword(currentPassword))) {
      res.status(401).json({
        status: 'error',
        message: 'Current password is incorrect',
      });
      return;
    }

    // Update password
    user.password = newPassword;
    await user.save();

    // Send notification email
    await sendEmail({
      to: user.email,
      subject: 'Password Changed - Ayonton Systems',
      template: 'password-changed',
      context: {
        name: user.name,
        company: 'Ayonton Systems',
      },
    });

    res.json({
      status: 'success',
      message: 'Password changed successfully',
    });
  } catch (error: any) {
    console.error('Change password error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: error.message,
    });
  }
};