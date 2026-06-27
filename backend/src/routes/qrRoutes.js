const express = require('express');
const { check } = require('express-validator');
const { generateQR, getHistory, deleteQR, downloadQR, scanQR } = require('../controllers/qrController');
const { protect } = require('../middleware/authMiddleware');
const { validate } = require('../middleware/validateMiddleware');

const router = express.Router();

router.post(
  '/generate',
  protect,
  [
    check('text', 'Text/URL is required').not().isEmpty(),
    validate
  ],
  generateQR
);

router.get('/history', protect, getHistory);
router.delete('/:id', protect, deleteQR);
router.get('/download/:id', protect, downloadQR);

// Public route for scanning/redirecting
router.get('/scan/:id', scanQR);

module.exports = router;
