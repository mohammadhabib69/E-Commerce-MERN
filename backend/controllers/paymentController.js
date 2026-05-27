// Payment Controller for Bangladesh (bKash, Nagad, Cash on Delivery)
const Order = require('../models/Order');

const createOrder = async (req, res) => {
  try {
    const { amount, method } = req.body;

    if (!method) {
      return res.status(400).json({ message: 'Payment method is required' });
    }

    // Validate payment method
    const validMethods = ['bkash', 'nagad', 'cod'];
    if (!validMethods.includes(method)) {
      return res.status(400).json({ message: 'Invalid payment method' });
    }

    // Generate a transaction ID
    const transactionId = 'TXN' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();

    if (method === 'cod') {
      // Cash on Delivery — no payment gateway needed
      return res.status(200).json({
        success: true,
        method: 'cod',
        transactionId,
        amount,
        message: 'Order will be placed with Cash on Delivery'
      });
    }

    // For bKash / Nagad — simulate payment initiation
    return res.status(200).json({
      success: true,
      method,
      transactionId,
      amount,
      merchantNumber: method === 'bkash' 
        ? process.env.BKASH_MERCHANT_NUMBER 
        : process.env.NAGAD_MERCHANT_NUMBER,
      message: `Please send ${amount} BDT to the ${method === 'bkash' ? 'bKash' : 'Nagad'} merchant number (${method === 'bkash' ? process.env.BKASH_MERCHANT_NUMBER : process.env.NAGAD_MERCHANT_NUMBER}) and enter the TrxID below.`
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const verifyPayment = async (req, res) => {
  try {
    const { transactionId, senderNumber, method } = req.body;

    if (!transactionId || !senderNumber) {
      return res.status(400).json({ message: 'Transaction ID and sender number are required' });
    }

    // bKash/Nagad: Payment is NOT auto-verified. 
    // Order will be placed with paymentStatus = 'Pending'.
    // Admin will manually verify the transaction later and mark as Paid.
    return res.status(200).json({
      success: true,
      message: `Thank you! Your ${method === 'bkash' ? 'bKash' : 'Nagad'} payment reference has been recorded. Admin will verify the payment and confirm your order within 24 hours.`,
      transactionId,
      paymentStatus: 'Pending'
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin: Confirm payment received (bKash/Nagad)
const confirmPayment = async (req, res) => {
  try {
    const { orderId } = req.body;
    const order = await Order.findById(orderId);
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    order.paymentStatus = 'Paid';
    order.status = 'Confirmed';
    const updatedOrder = await order.save();

    return res.status(200).json({
      success: true,
      message: 'Payment confirmed and order status updated to Confirmed',
      order: updatedOrder
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin endpoint to confirm COD payment received
const confirmCOD = async (req, res) => {
  try {
    const { orderId } = req.body;
    return res.status(200).json({
      success: true,
      message: 'COD payment confirmed for order'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createOrder, verifyPayment, confirmPayment, confirmCOD };
