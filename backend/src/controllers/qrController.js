const QRCode = require('../models/QRCode');
const { generateQRImage } = require('../utils/qrGenerator');
const cloudinary = require('../config/cloudinary');

// @desc    Generate a new QR code
// @route   POST /api/qr/generate
// @access  Private
const generateQR = async (req, res, next) => {
  try {
    const { text, type, size, color, background } = req.body;

    // Generate base64 QR code image
    const qrDataURI = await generateQRImage(text, { size, color, background });

    // Upload to Cloudinary
    const uploadResponse = await cloudinary.uploader.upload(qrDataURI, {
      folder: 'qrforge',
    });

    // Create DB record
    const qrCode = await QRCode.create({
      userId: req.user._id,
      text,
      type: type || 'url',
      imageUrl: uploadResponse.secure_url,
    });

    res.status(201).json({
      success: true,
      message: 'QR Code generated successfully',
      data: {
        qrImage: qrCode.imageUrl,
        id: qrCode._id,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's QR code history
// @route   GET /api/qr/history
// @access  Private
const getHistory = async (req, res, next) => {
  try {
    const qrCodes = await QRCode.find({ userId: req.user._id }).sort({ createdAt: -1 });

    res.json({
      success: true,
      message: 'History fetched successfully',
      data: qrCodes,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a QR code
// @route   DELETE /api/qr/:id
// @access  Private
const deleteQR = async (req, res, next) => {
  try {
    const qrCode = await QRCode.findById(req.params.id);

    if (!qrCode) {
      res.status(404);
      throw new Error('QR Code not found');
    }

    // Ensure the QR code belongs to the logged-in user
    if (qrCode.userId.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error('Not authorized to delete this QR code');
    }

    // Optional: Delete from Cloudinary
    // const publicId = qrCode.imageUrl.split('/').pop().split('.')[0];
    // await cloudinary.uploader.destroy(`qrforge/${publicId}`);

    await qrCode.deleteOne();

    res.json({
      success: true,
      message: 'QR Code deleted successfully',
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Download a QR code image
// @route   GET /api/qr/download/:id
// @access  Private
const downloadQR = async (req, res, next) => {
  try {
    const qrCode = await QRCode.findById(req.params.id);

    if (!qrCode) {
      res.status(404);
      throw new Error('QR Code not found');
    }

    if (qrCode.userId.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error('Not authorized to download this QR code');
    }

    // Redirect to Cloudinary URL with fl_attachment for forced download
    const downloadUrl = qrCode.imageUrl.replace('/upload/', '/upload/fl_attachment/');
    res.redirect(downloadUrl);
  } catch (error) {
    next(error);
  }
};

// @desc    Handle QR code scan/redirect
// @route   GET /api/qr/scan/:id
// @access  Public
const scanQR = async (req, res, next) => {
  try {
    const qrCode = await QRCode.findById(req.params.id);

    if (!qrCode) {
      res.status(404);
      throw new Error('QR Code not found');
    }

    // Increment scan count
    qrCode.scans += 1;
    await qrCode.save();

    // Redirect to the original text (URL)
    // If it's a contact or wifi QR, a redirect might not make sense, 
    // but the prompt specified: "Redirect user to original URL".
    res.redirect(qrCode.text);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  generateQR,
  getHistory,
  deleteQR,
  downloadQR,
  scanQR,
};
