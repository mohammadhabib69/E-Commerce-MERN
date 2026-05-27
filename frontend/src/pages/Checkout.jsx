import React, { useState, useContext } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { clearCart } from '../redux/cartSlice';

const Checkout = () => {
  const { user } = useContext(AuthContext);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    fullName: '', street: '', city: '', postalCode: '', country: 'Bangladesh'
  });

  const [paymentMethod, setPaymentMethod] = useState('');
  const [senderNumber, setSenderNumber] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [paymentStep, setPaymentStep] = useState('select'); // select | pay | confirm
  const [loading, setLoading] = useState(false);

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handleInitiatePayment = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/payment/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: totalPrice, method: paymentMethod })
      });
      const data = await res.json();

      if (res.ok) {
        if (paymentMethod === 'cod') {
          // COD — directly place order
          await placeOrder('cod', 'COD_' + Date.now());
        } else {
          // bKash / Nagad — show payment instructions
          setPaymentStep('pay');
          alert(
            `Please send ${totalPrice} BDT to:\n` +
            `${paymentMethod === 'bkash' ? 'bKash' : 'Nagad'} Number: ${data.merchantNumber}\n\n` +
            `After sending money, enter the sender number and transaction ID below.`
          );
        }
      } else {
        alert(data.message || 'Payment initiation failed');
      }
    } catch (error) {
      console.error(error);
      alert('Payment initiation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyAndPlaceOrder = async () => {
    if (!senderNumber || !transactionId) {
      alert('Please enter sender number and transaction ID');
      return;
    }

    setLoading(true);
    try {
      const verifyRes = await fetch('/api/payment/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          transactionId, 
          senderNumber, 
          method: paymentMethod 
        })
      });
      const verifyData = await verifyRes.json();

      if (verifyRes.ok) {
        await placeOrder(paymentMethod, transactionId);
      } else {
        alert(verifyData.message || 'Payment verification failed');
      }
    } catch (error) {
      console.error(error);
      alert('Payment verification failed');
    } finally {
      setLoading(false);
    }
  };

  const placeOrder = async (method, paymentId) => {
    try {
      const saveOrderRes = await fetch('/api/orders', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`
        },
        body: JSON.stringify({
          items: cartItems,
          totalAmount: totalPrice,
          address,
          paymentId,
          paymentMethod: method,
          senderNumber: method === 'bkash' || method === 'nagad' ? senderNumber : ''
        })
      });

      if (saveOrderRes.ok) {
        dispatch(clearCart());
        navigate('/ordersuccess');
      } else {
        const errData = await saveOrderRes.json();
        alert(errData.message || 'Order saving failed');
      }
    } catch (error) {
      console.error(error);
      alert('Order saving failed');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please login first");
      navigate('/login');
      return;
    }
    if (!paymentMethod) {
      alert("Please select a payment method");
      return;
    }
    handleInitiatePayment();
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      <div className="checkout-content">
        <form onSubmit={handleSubmit} className="shipping-form">
          <h3>Shipping Address</h3>
          <input 
            type="text" placeholder="Full Name" required 
            value={address.fullName} 
            onChange={(e) => setAddress({...address, fullName: e.target.value})} 
          />
          <input 
            type="text" placeholder="Street" required 
            value={address.street} 
            onChange={(e) => setAddress({...address, street: e.target.value})} 
          />
          <input 
            type="text" placeholder="City" required 
            value={address.city} 
            onChange={(e) => setAddress({...address, city: e.target.value})} 
          />
          <input 
            type="text" placeholder="Postal Code" required 
            value={address.postalCode} 
            onChange={(e) => setAddress({...address, postalCode: e.target.value})} 
          />
          <input 
            type="text" placeholder="Country" required 
            value={address.country} 
            onChange={(e) => setAddress({...address, country: e.target.value})} 
          />

          <h3>Payment Method</h3>
          <div className="payment-methods">
            <label className={`payment-option ${paymentMethod === 'bkash' ? 'selected' : ''}`}>
              <input 
                type="radio" name="payment" value="bkash" 
                checked={paymentMethod === 'bkash'}
                onChange={(e) => { setPaymentMethod(e.target.value); setPaymentStep('select'); }}
              />
              <span>bKash</span>
            </label>
            <label className={`payment-option ${paymentMethod === 'nagad' ? 'selected' : ''}`}>
              <input 
                type="radio" name="payment" value="nagad" 
                checked={paymentMethod === 'nagad'}
                onChange={(e) => { setPaymentMethod(e.target.value); setPaymentStep('select'); }}
              />
              <span>Nagad</span>
            </label>
            <label className={`payment-option ${paymentMethod === 'cod' ? 'selected' : ''}`}>
              <input 
                type="radio" name="payment" value="cod" 
                checked={paymentMethod === 'cod'}
                onChange={(e) => { setPaymentMethod(e.target.value); setPaymentStep('select'); }}
              />
              <span>Cash on Delivery</span>
            </label>
          </div>

          {paymentStep === 'pay' && (
            <div className="payment-confirm-form">
              <h4>Confirm bKash/Nagad Payment</h4>
              <input 
                type="text" placeholder="Your bKash/Nagad Number" required
                value={senderNumber}
                onChange={(e) => setSenderNumber(e.target.value)}
              />
              <input 
                type="text" placeholder="Transaction ID (TrxID)" required
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
              />
              <button type="button" className="btn" onClick={handleVerifyAndPlaceOrder} disabled={loading}>
                {loading ? 'Verifying...' : 'Confirm Payment & Place Order'}
              </button>
            </div>
          )}

          {paymentStep === 'select' && (
            <div className="checkout-summary">
              <h4>Total to Pay: ৳{totalPrice.toFixed(2)} BDT</h4>
              <button type="submit" className="btn" disabled={loading}>
                {loading ? 'Processing...' : paymentMethod === 'cod' ? 'Place Order (COD)' : 'Proceed to Pay'}
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Checkout;