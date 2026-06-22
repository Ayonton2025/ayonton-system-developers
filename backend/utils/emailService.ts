import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';
import handlebars from 'handlebars';

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Load email templates
const loadTemplate = (templateName: string, context: any): string => {
  try {
    const templatePath = path.join(__dirname, '../templates/emails', `${templateName}.hbs`);
    const templateSource = fs.readFileSync(templatePath, 'utf8');
    const template = handlebars.compile(templateSource);
    return template(context);
  } catch (error) {
    console.error(`Error loading template ${templateName}:`, error);
    // Return a simple fallback template
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #3b82f6; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background: #f9f9f9; }
          .footer { padding: 20px; text-align: center; color: #666; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Ayonton Systems</h1>
          </div>
          <div class="content">
            ${context.message || 'This is a notification from Ayonton Systems.'}
          </div>
          <div class="footer">
            <p>&copy; 2024 Ayonton Systems. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `;
  }
};

export interface EmailOptions {
  to: string;
  subject: string;
  template: string;
  context: any;
  attachments?: any[];
}

export const sendEmail = async (options: EmailOptions): Promise<void> => {
  try {
    const html = loadTemplate(options.template, options.context);
    const mailOptions = {
      from: `"Ayonton Systems" <${process.env.EMAIL_USER}>`,
      to: options.to,
      subject: options.subject,
      html: html,
      attachments: options.attachments,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Email sent successfully to ${options.to}`);
  } catch (error: any) {
    console.error('Error sending email:', error);
    throw error;
  }
};

// Verify transporter configuration
export const verifyEmailTransporter = async (): Promise<boolean> => {
  try {
    await transporter.verify();
    console.log('Email transporter is ready');
    return true;
  } catch (error) {
    console.error('Email transporter verification failed:', error);
    return false;
  }
};