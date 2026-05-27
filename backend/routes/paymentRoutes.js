const express = require('express');
const { createOrder, verifyPayment, confirmPayment, confirmCOD } = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

const router = express.Router();

router.post('/order', createOrder);
router.post('/verify', verifyPayment);
router.post('/confirm-payment', protect, admin, confirmPayment);
router.post('/confirm-cod', protect, admin, confirmCOD);

module.exports = router;
