const Message = require('../models/Message');
const { sendContactNotification } = require('../utils/emailService');
const { successResponse, errorResponse } = require('../utils/apiResponse');

// POST /api/contact
const submitContactForm = async (req, res, next) => {
  try {
    const { name, email, subject, message, honeypot } = req.body;

    // Honeypot spam check - bots often fill hidden input fields
    if (honeypot && honeypot.trim() !== '') {
      console.warn(`🤖 Spam bot trapped by honeypot field from IP: ${req.ip}`);
      return successResponse(res, null, 'Message received successfully');
    }

    // Capture client IP
    const clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress || req.ip;

    // Save message to MongoDB
    const savedMessage = await Message.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject.trim(),
      message: message.trim(),
      ip: String(clientIp)
    });

    // Send email notification asynchronously
    sendContactNotification({
      name: savedMessage.name,
      email: savedMessage.email,
      subject: savedMessage.subject,
      message: savedMessage.message
    }).catch((err) => console.error('Background email failed:', err.message));

    return successResponse(
      res,
      { id: savedMessage._id, createdAt: savedMessage.createdAt },
      'Thank you! Your message has been sent successfully.',
      201
    );
  } catch (error) {
    next(error);
  }
};

// GET /api/admin/messages (Admin only)
const getMessages = async (req, res, next) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    const unreadCount = await Message.countDocuments({ isRead: false });

    return successResponse(res, { messages, unreadCount }, 'Messages retrieved successfully');
  } catch (error) {
    next(error);
  }
};

// PATCH /api/admin/messages/:id/read (Admin only)
const markMessageAsRead = async (req, res, next) => {
  try {
    const { id } = req.params;
    const message = await Message.findById(id);

    if (!message) {
      return errorResponse(res, 'Message not found', 404);
    }

    message.isRead = req.body.isRead !== undefined ? req.body.isRead : true;
    await message.save();

    return successResponse(res, message, 'Message status updated');
  } catch (error) {
    next(error);
  }
};

// DELETE /api/admin/messages/:id (Admin only)
const deleteMessage = async (req, res, next) => {
  try {
    const { id } = req.params;
    const message = await Message.findByIdAndDelete(id);

    if (!message) {
      return errorResponse(res, 'Message not found', 404);
    }

    return successResponse(res, null, 'Message deleted successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  submitContactForm,
  getMessages,
  markMessageAsRead,
  deleteMessage
};
