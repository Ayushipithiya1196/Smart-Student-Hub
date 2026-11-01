import Notification from '../models/Notification.js';
import asyncHandler from '../utils/asyncHandler.js';

// @desc    Get logged in user notifications
// @route   GET /api/v1/notifications
// @access  Private
export const getMyNotifications = asyncHandler(async (req, res) => {
  const notifications = await Notification.find({ recipient: req.user._id }).sort({ createdAt: -1 });

  res.json({
    success: true,
    count: notifications.length,
    unreadCount: notifications.filter(n => !n.read).length,
    data: notifications,
  });
});

// @desc    Mark a notification as read
// @route   PUT /api/v1/notifications/:id/read
// @access  Private
export const markAsRead = asyncHandler(async (req, res) => {
  const notif = await Notification.findById(req.params.id);

  if (!notif) {
    res.status(404);
    throw new Error('Notification record not found');
  }

  if (notif.recipient.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to modify this notification');
  }

  notif.read = true;
  await notif.save();

  res.json({
    success: true,
    message: 'Notification marked as read',
    data: notif,
  });
});

// @desc    Mark all user notifications as read
// @route   PUT /api/v1/notifications/read-all
// @access  Private
export const markAllAsRead = asyncHandler(async (req, res) => {
  await Notification.updateMany({ recipient: req.user._id, read: false }, { read: true });

  res.json({
    success: true,
    message: 'All notifications marked as read',
  });
});
