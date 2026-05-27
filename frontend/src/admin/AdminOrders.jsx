import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const AdminOrders = () => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const res = await fetch('/api/orders', {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      const data = await res.json();
      setOrders(Array.isArray(data) ? data : []);
    };
    fetchOrders();
  }, [user]);

  const updateStatus = async (id, status) => {
    const res = await fetch(`/api/orders/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${user.token}` },
      body: JSON.stringify({ status })
    });
    if (res.ok) {
      setOrders(orders.map(order => order._id === id ? { ...order, status } : order));
    }
  };

  const confirmPayment = async (orderId) => {
    const res = await fetch('/api/payment/confirm-payment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${user.token}` },
      body: JSON.stringify({ orderId })
    });
    if (res.ok) {
      setOrders(orders.map(order => 
        order._id === orderId ? { ...order, paymentStatus: 'Paid', status: 'Confirmed' } : order
      ));
      alert('Payment confirmed! Order is now Confirmed.');
    } else {
      alert('Failed to confirm payment');
    }
  };

  const getPaymentBadge = (order) => {
    const method = order.paymentMethod || 'N/A';
    const pStatus = order.paymentStatus || 'N/A';
    
    if (method === 'cod') {
      return <span style={{ color: '#facc15' }}>COD (Unpaid)</span>;
    }
    
    if (pStatus === 'Paid') {
      return <span style={{ color: '#22c55e' }}>✓ {method.toUpperCase()} Paid</span>;
    }
    
    return <span style={{ color: '#ef4444' }}>⏳ {method.toUpperCase()} Pending</span>;
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ color: '#f97316', marginBottom: '20px' }}>Manage Orders</h2>
      <div style={{ overflowX: 'auto' }}>
        <table style={tableStyle}>
          <thead>
            <tr style={rowStyle}>
              <th style={thStyle}>ORDER ID</th>
              <th style={thStyle}>USER</th>
              <th style={thStyle}>TOTAL</th>
              <th style={thStyle}>PAYMENT</th>
              <th style={thStyle}>STATUS</th>
              <th style={thStyle}>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order._id} style={rowStyle}>
                <td style={tdStyle}>{order._id.substring(0, 8)}...</td>
                <td style={tdStyle}>{order.userId?.name || 'Deleted User'}</td>
                <td style={tdStyle}>৳{order.totalAmount.toFixed(2)}</td>
                <td style={tdStyle}>
                  {getPaymentBadge(order)}
                  {order.senderNumber && (
                    <div style={{ fontSize: '0.8rem', color: '#a1a1aa', marginTop: '4px' }}>
                      Sender: {order.senderNumber}
                    </div>
                  )}
                  {order.paymentId && order.paymentMethod !== 'cod' && (
                    <div style={{ fontSize: '0.8rem', color: '#a1a1aa' }}>
                      TrxID: {order.paymentId}
                    </div>
                  )}
                </td>
                <td style={tdStyle}>
                  <select 
                    value={order.status} 
                    onChange={(e) => updateStatus(order._id, e.target.value)}
                    style={{ background: '#09090b', color: '#fff', padding: '6px', border: '1px solid #27272a', borderRadius: '4px', outline: 'none' }}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
                <td style={tdStyle}>
                  {(order.paymentMethod === 'bkash' || order.paymentMethod === 'nagad') && 
                   order.paymentStatus !== 'Paid' && (
                    <button 
                      onClick={() => confirmPayment(order._id)}
                      style={{ background: '#22c55e', color: '#000', border: 'none', padding: '8px 14px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', fontFamily: 'inherit' }}
                    >
                      ✓ Confirm Payment
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const containerStyle = { maxWidth: '1200px', margin: '40px auto', padding: '30px', background: '#18181b', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', color: '#fafafa' };
const tableStyle = { width: '100%', borderCollapse: 'collapse' };
const rowStyle = { borderBottom: '1px solid rgba(255,255,255,0.1)' };
const thStyle = { padding: '15px', textAlign: 'left', color: '#a1a1aa', fontSize: '0.9rem' };
const tdStyle = { padding: '15px', textAlign: 'left' };

export default AdminOrders;