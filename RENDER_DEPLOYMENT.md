# 🚀 Render Deployment Guide — ShopNest

## উপায় ১: Backend + Frontend একসাথে (সবচেয়ে সহজ ও ফ্রি)

এই প্রোজেক্টের `server.js` ইতিমধ্যে production মোডে frontend এর build serve করার জন্য সেট করা আছে। তাই **একটি মাত্র Web Service** দিয়েই পুরো অ্যাপ চালানো যাবে।

### ✅ Step 1: Render এ Web Service তৈরি করুন

1. https://dashboard.render.com এ login করুন (Google/GitHub দিয়ে)
2. **"New +" → "Web Service"** এ ক্লিক করুন
3. আপনার GitHub repo **`E-Commerce-MERN`** কানেক্ট করুন
4. নিচের সেটিংস দিন:

### ✅ Step 2: Web Service Settings

| Setting | Value |
|---------|-------|
| **Name** | `shopnest-app` (যেকোনো নাম) |
| **Region** | `Singapore` (Bangladesh-এর কাছে) |
| **Branch** | `master` |
| **Runtime** | `Node` |
| **Build Command** | `cd frontend && npm install && npm run build && cd ../backend && npm install` |
| **Start Command** | `cd backend && node server.js` |
| **Plan** | **Free** ($0/month) ✅ |

### ✅ Step 3: Environment Variables (Advanced → Add Environment Variables)

নিচের সবগুলো **Must** যোগ করুন:

| Key | Value |
|-----|-------|
| `NODE_ENV` | `production` |
| `MONGO_URI` | `mongodb+srv://habib:BuWmOGivWMj6GDG5@e-commerce.oe7monp.mongodb.net/shopnest` |
| `JWT_SECRET` | `2a54a028e6528172913825d699646bc5` |
| `CLOUDINARY_CLOUD_NAME` | `dqgg3rhzp` |
| `CLOUDINARY_API_KEY` | `644829923434931` |
| `CLOUDINARY_API_SECRET` | `77o_YyL_ZS2uS1aWtOFeu5GdqqQ` |
| `CURRENCY` | `BDT` |
| `GMAIL_USER` | `mohammadhabib42730@gmail.com` |
| `GMAIL_PASS` | `kchusnquxakiynxi` |
| `FRONTEND_URL` | *(ডিপ্লয় হওয়ার পর Render থেকে দেওয়া URL দিন)* |

### ✅ Step 4: Deploy বাটনে ক্লিক করুন

Render automaticভাবে build করে deploy করবে (৫-১০ মিনিট লাগতে পারে)।

### ✅ Step 5: Deployment Complete

ডিপ্লয় শেষে Render আপনাকে একটা URL দেবে যেমন: `https://shopnest-app.onrender.com`

এই URL-এ গেলেই পুরো অ্যাপ (Frontend + Backend) কাজ করবে! 🎉

### ✅ Step 6: Admin Panel

**Login URL:** `https://shopnest-app.onrender.com/login`
- Email: `admin@shopnest.com`
- Password: `password123`

---

## উপায় ২: আলাদা আলাদা (Backend → Web Service + Frontend → Static Site)

Frontend বেশি ট্রাফিক পেলে আলাদা করা ভালো, তবে **উপায় ১-ই যথেষ্ট** ফ্রি টায়ারের জন্য।