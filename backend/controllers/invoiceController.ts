import { Request, Response } from 'express';
import Invoice from '../models/Invoice';
import Payment from '../models/Payment';
import Project from '../models/Project';
import { sendEmail } from '../utils/emailService';
import PDFDocument from 'pdfkit';

export const createInvoice = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      projectId,
      clientId,
      items,
      dueDate,
      notes,
      taxRate = 0,
      discount = 0,
    } = req.body;

    // Calculate totals
    const subtotal = items.reduce((sum: number, item: any) => sum + item.total, 0);
    const taxAmount = (subtotal * taxRate) / 100;
    const discountAmount = (subtotal * discount) / 100;
    const total = subtotal + taxAmount - discountAmount;

    const invoice = await Invoice.create({
      invoiceNumber: `INV-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      project: projectId,
      client: clientId,
      items,
      subtotal,
      taxRate,
      taxAmount,
      discount,
      discountAmount,
      total,
      dueDate: new Date(dueDate),
      notes,
      status: 'pending',
    });

    // Send invoice to client
    const client = await import('../models/User').then(mod =>
      mod.default.findById(clientId)
    );
    
    if (client) {
      await sendEmail({
        to: client.email,
        subject: `New Invoice - ${invoice.invoiceNumber}`,
        template: 'new-invoice',
        context: {
          clientName: client.name,
          invoiceNumber: invoice.invoiceNumber,
          dueDate: invoice.dueDate.toLocaleDateString(),
          total: invoice.total,
          company: 'Ayonton Systems',
        },
        attachments: [
          {
            filename: `invoice-${invoice.invoiceNumber}.pdf`,
            path: await generateInvoicePDF(invoice),
          },
        ],
      });
    }

    res.status(201).json({
      status: 'success',
      message: 'Invoice created successfully',
      data: {
        invoice,
      },
    });
  } catch (error: any) {
    console.error('Create invoice error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to create invoice',
      error: error.message,
    });
  }
};

export const getInvoices = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as any).user._id;
    const userRole = (req as any).user.role;
    const { page = 1, limit = 10, status, projectId } = req.query;

    let filter: any = {};
    
    if (userRole === 'client') {
      filter.client = userId;
    }
    
    if (status) {
      filter.status = status;
    }
    
    if (projectId) {
      filter.project = projectId;
    }

    const invoices = await Invoice.find(filter)
      .populate('project', 'title')
      .populate('client', 'name email profile')
      .sort({ createdAt: -1 })
      .limit(Number(limit) * 1)
      .skip((Number(page) - 1) * Number(limit));

    const total = await Invoice.countDocuments(filter);

    res.json({
      status: 'success',
      data: {
        invoices,
        pagination: {
          current: Number(page),
          pages: Math.ceil(total / Number(limit)),
          total,
        },
      },
    });
  } catch (error: any) {
    console.error('Get invoices error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch invoices',
      error: error.message,
    });
  }
};

export const getInvoiceById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { invoiceId } = req.params;
    const userId = (req as any).user._id;
    const userRole = (req as any).user.role;

    let filter: any = { _id: invoiceId };
    
    if (userRole === 'client') {
      filter.client = userId;
    }

    const invoice = await Invoice.findOne(filter)
      .populate('project', 'title description')
      .populate('client', 'name email profile phone company')
      .populate('payment', 'amount currency paymentMethod completedAt');

    if (!invoice) {
      res.status(404).json({
        status: 'error',
        message: 'Invoice not found',
      });
      return;
    }

    res.json({
      status: 'success',
      data: {
        invoice,
      },
    });
  } catch (error: any) {
    console.error('Get invoice by ID error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch invoice',
      error: error.message,
    });
  }
};

export const updateInvoiceStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { invoiceId } = req.params;
    const { status } = req.body;

    const invoice = await Invoice.findByIdAndUpdate(
      invoiceId,
      { status },
      { new: true, runValidators: true }
    ).populate('client', 'name email');

    if (!invoice) {
      res.status(404).json({
        status: 'error',
        message: 'Invoice not found',
      });
      return;
    }

    // If invoice is paid, create payment record
    if (status === 'paid') {
      const payment = await Payment.create({
        user: (invoice.client as any)._id,
        project: invoice.project,
        amount: invoice.total,
        currency: 'USD', // Default currency
        paymentMethod: 'manual',
        status: 'completed',
        completedAt: new Date(),
        invoice: invoice._id,
      });

      invoice.payment = payment._id;
      await invoice.save();

      // Update project payment status
      if (invoice.project) {
        await Project.findByIdAndUpdate(invoice.project, {
          paymentStatus: 'paid',
        });
      }
    }

    res.json({
      status: 'success',
      message: 'Invoice status updated successfully',
      data: {
        invoice,
      },
    });
  } catch (error: any) {
    console.error('Update invoice status error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to update invoice status',
      error: error.message,
    });
  }
};

export const downloadInvoicePDF = async (req: Request, res: Response): Promise<void> => {
  try {
    const { invoiceId } = req.params;
    const userId = (req as any).user._id;
    const userRole = (req as any).user.role;

    let filter: any = { _id: invoiceId };
    
    if (userRole === 'client') {
      filter.client = userId;
    }

    const invoice = await Invoice.findOne(filter)
      .populate('project', 'title')
      .populate('client', 'name email profile phone company');

    if (!invoice) {
      res.status(404).json({
        status: 'error',
        message: 'Invoice not found',
      });
      return;
    }

    const pdfBuffer = await generateInvoicePDF(invoice);
    
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=invoice-${invoice.invoiceNumber}.pdf`);
    res.send(pdfBuffer);
  } catch (error: any) {
    console.error('Download invoice PDF error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to generate invoice PDF',
      error: error.message,
    });
  }
};

export const sendInvoiceReminder = async (req: Request, res: Response): Promise<void> => {
  try {
    const { invoiceId } = req.params;

    const invoice = await Invoice.findById(invoiceId)
      .populate('client', 'name email')
      .populate('project', 'title');

    if (!invoice) {
      res.status(404).json({
        status: 'error',
        message: 'Invoice not found',
      });
      return;
    }

    if (invoice.status === 'paid') {
      res.status(400).json({
        status: 'error',
        message: 'Cannot send reminder for paid invoice',
      });
      return;
    }

    await sendEmail({
      to: (invoice.client as any).email,
      subject: `Payment Reminder - Invoice ${invoice.invoiceNumber}`,
      template: 'invoice-reminder',
      context: {
        clientName: (invoice.client as any).name,
        invoiceNumber: invoice.invoiceNumber,
        dueDate: invoice.dueDate.toLocaleDateString(),
        total: invoice.total,
        projectTitle: (invoice.project as any)?.title || 'N/A',
        company: 'Ayonton Systems',
      },
      attachments: [
        {
          filename: `invoice-${invoice.invoiceNumber}.pdf`,
          path: await generateInvoicePDF(invoice),
        },
      ],
    });

    // Update last reminder sent date
    invoice.lastReminderSent = new Date();
    await invoice.save();

    res.json({
      status: 'success',
      message: 'Invoice reminder sent successfully',
    });
  } catch (error: any) {
    console.error('Send invoice reminder error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to send invoice reminder',
      error: error.message,
    });
  }
};

// Helper function to generate invoice PDF
async function generateInvoicePDF(invoice: any): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ margin: 50 });
      const buffers: any[] = [];

      doc.on('data', buffers.push.bind(buffers));
      doc.on('end', () => {
        const pdfData = Buffer.concat(buffers);
        resolve(pdfData);
      });

      // Header
      doc.fontSize(20).font('Helvetica-Bold').text('AYONTON SYSTEMS', 50, 50);
      doc.fontSize(10).font('Helvetica').text('System Development Experts', 50, 75);
      
      doc.fontSize(14).font('Helvetica-Bold').text('INVOICE', 400, 50);
      doc.fontSize(10).font('Helvetica').text(`#${invoice.invoiceNumber}`, 400, 70);

      // Client Information
      doc.fontSize(12).font('Helvetica-Bold').text('Bill To:', 50, 120);
      doc.fontSize(10).font('Helvetica')
        .text((invoice.client as any)?.name || '', 50, 140)
        .text((invoice.client as any)?.email || '', 50, 155);
      
      if ((invoice.client as any)?.profile?.company) {
        doc.text((invoice.client as any).profile.company, 50, 170);
      }

      // Invoice Details
      doc.fontSize(12).font('Helvetica-Bold').text('Invoice Details:', 400, 120);
      doc.fontSize(10).font('Helvetica')
        .text(`Date: ${invoice.createdAt.toLocaleDateString()}`, 400, 140)
        .text(`Due Date: ${invoice.dueDate.toLocaleDateString()}`, 400, 155)
        .text(`Status: ${invoice.status.toUpperCase()}`, 400, 170);

      // Items Table
      let yPosition = 220;
      
      // Table Header
      doc.fontSize(10).font('Helvetica-Bold')
        .text('Description', 50, yPosition)
        .text('Quantity', 300, yPosition)
        .text('Unit Price', 350, yPosition)
        .text('Total', 450, yPosition);
      
      yPosition += 20;
      doc.moveTo(50, yPosition).lineTo(550, yPosition).stroke();

      // Table Rows
      invoice.items.forEach((item: any) => {
        yPosition += 20;
        doc.fontSize(9).font('Helvetica')
          .text(item.description, 50, yPosition, { width: 240 })
          .text(item.quantity.toString(), 300, yPosition)
          .text(`$${item.unitPrice.toFixed(2)}`, 350, yPosition)
          .text(`$${item.total.toFixed(2)}`, 450, yPosition);
      });

      yPosition += 30;
      
      // Totals
      doc.fontSize(10).font('Helvetica')
        .text('Subtotal:', 400, yPosition)
        .text(`$${invoice.subtotal.toFixed(2)}`, 450, yPosition);
      
      yPosition += 15;
      
      if (invoice.taxRate > 0) {
        doc.text(`Tax (${invoice.taxRate}%):`, 400, yPosition)
          .text(`$${invoice.taxAmount.toFixed(2)}`, 450, yPosition);
        yPosition += 15;
      }
      
      if (invoice.discount > 0) {
        doc.text(`Discount (${invoice.discount}%):`, 400, yPosition)
          .text(`-$${invoice.discountAmount.toFixed(2)}`, 450, yPosition);
        yPosition += 15;
      }
      
      doc.fontSize(12).font('Helvetica-Bold')
        .text('Total:', 400, yPosition)
        .text(`$${invoice.total.toFixed(2)}`, 450, yPosition);

      // Notes
      if (invoice.notes) {
        yPosition += 40;
        doc.fontSize(10).font('Helvetica-Bold').text('Notes:', 50, yPosition);
        doc.fontSize(9).font('Helvetica').text(invoice.notes, 50, yPosition + 15, { width: 500 });
      }

      // Footer
      const footerY = 750;
      doc.fontSize(8).font('Helvetica')
        .text('Thank you for your business!', 50, footerY)
        .text('Ayonton Systems - Building the future with code', 50, footerY + 12)
        .text('Email: contact@ayonton.com | Phone: +1 (555) 123-4567', 50, footerY + 24);

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
}