<div align="center">
  <img src="https://cdn-icons-png.flaticon.com/512/3514/3514491.png" alt="ShopNest Logo" width="80" />
  <h1>ShopNest - Full-Stack MERN E-Commerce App</h1>
  <p>A complete E-commerce platform built with React, Node.js, Express & MongoDB — designed for Bangladesh with bKash, Nagad & Cash on Delivery payment support.</p>
  <p>Built by <strong>Mohammad Habib</strong></p>
</div>

---

## 🛠 Tech Stack

- **Frontend:** React.js (CRA), Redux Toolkit, React Router v6
- **Backend:** Node.js, Express.js, JWT Authentication
- **Database:** MongoDB with Mongoose ODM
- **Storage:** Cloudinary for product image uploads
- **Payments:** bKash, Nagad, Cash on Delivery (Bangladesh)

---

## 🚀 Features

- ✅ User Registration & Login with JWT
- ✅ Product Browsing with Categories
- ✅ Shopping Cart with Redux
- ✅ Checkout with **bKash, Nagad & COD**
- ✅ Admin Dashboard with Analytics
- ✅ Order Management (Pending → Confirmed → Shipped → Delivered)
- ✅ Payment Confirmation System (Admin verifies bKash/Nagad payments)
- ✅ Product Image Upload via Cloudinary
- ✅ Email Notifications (Welcome, Order Confirmation)
- ✅ Responsive Dark-Themed UI

---

## 🚀 Quick Start

### 1️⃣ Clone & Install

```bash
git clone https://github.com/yourusername/shopnest-ecom.git
cd shopnest-ecom
npm run build
```

### 2️⃣ Environment Setup

Create `backend/.env`:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CURRENCY=BDT
GMAIL_USER=your_email@gmail.com
GMAIL_PASS=your_app_password
FRONTEND_URL=http://localhost:3000
```

### 3️⃣ Seed Database

```bash
npm run seed
```

**Admin Login:**
- Email: `admin@shopnest.com`
- Password: `password123`

### 4️⃣ Run the App

```bash
npm run dev
```

- Frontend: **http://localhost:3000**
- Backend: **http://localhost:5000**

---

## 💳 Bangladesh Payment Integration

| Method | Status | Description |
|--------|--------|-------------|
| **bKash** | ✅ Active | Send money → Enter TrxID → Admin confirms |
| **Nagad** | ✅ Active | Send money → Enter TrxID → Admin confirms |
| **COD** | ✅ Active | Pay at delivery |

For bKash/Nagad production integration, update `.env` with your merchant numbers.

---

## 📁 Project Structure

```
shopnest-ecom/
├── backend/
│   ├── config/          # DB & Cloudinary config
│   ├── controllers/     # API logic
│   ├── middleware/       # Auth & Admin middleware
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express routes
│   ├── utils/           # Email utility
│   └── server.js        # Entry point
├── frontend/
│   ├── public/          # Static assets
│   └── src/
│       ├── admin/       # Admin panel pages
│       ├── components/  # Reusable components
│       ├── context/     # Auth context
│       ├── pages/       # All pages
│       ├── redux/       # Redux store & slices
│       └── styles/      # CSS files
└── package.json         # Root scripts
```

---

## 📄 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | User registration |
| POST | `/api/auth/login` | User login |
| POST | `/api/payment/order` | Initiate payment |
| POST | `/api/payment/verify` | Verify payment |
| POST | `/api/payment/confirm-payment` | Admin confirm payment |
| POST | `/api/orders` | Place order |
| GET | `/api/orders` | Get all orders (admin) |
| GET | `/api/admin/analytics` | Dashboard stats |

---

<div align="center">
  <p>Built with ❤️ by <strong>Mohammad Habib</strong> — Bangladesh</p>
</div>