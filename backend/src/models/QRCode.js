const mongoose = require('mongoose');

const qrCodeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    text: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      required: true,
      enum: ['url', 'text', 'wifi', 'contact'],
      default: 'url',
    },
    imageUrl: {
      type: String,
      required: true,
    },
    scans: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const QRCode = mongoose.model('QRCode', qrCodeSchema);

module.exports = QRCode;
