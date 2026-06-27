const qrcode = require('qrcode');

const generateQRImage = async (text, options = {}) => {
  try {
    const qrOptions = {
      width: options.size || 500,
      margin: 2,
      color: {
        dark: options.color || '#000000',
        light: options.background || '#ffffff',
      },
    };

    // Return the generated image as a data URI (base64)
    const qrDataURI = await qrcode.toDataURL(text, qrOptions);
    return qrDataURI;
  } catch (error) {
    throw new Error('Failed to generate QR code');
  }
};

module.exports = { generateQRImage };
