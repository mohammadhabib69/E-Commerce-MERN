# 🚀 Render Deployment Guide — ShopNest

## উপায় ১: Backend + Frontend একসাথে (সবচেয়ে সহজ ও ফ্রি)

এই প্রোজেক্টের `server.js` ইতিমধ্যে production মোডে frontend এর build serve করার জন্য সেট করা আছে। তাই **একটি মাত্র Web Service** দিয়েই পুরো অ্যাপ চালানো যাবে।

### ✅ Step 1: Render এ Web Service তৈরি করুন

1. https://dashboard.render.com এ login করুন (Google/GitHub দিয়ে)
2. **"New +" → "Web Service"** এ ক্লিক করুন
3. আপনার GitHub repo **`E-Commerce-MERN`** কানেক্ট করুন
4. নিচের সেটিংস দিন:

### ✅ Settings (উপায় ১)

| Setting | Value |
|---------|-------|
| **Name** | `shopnest-app` (যেকোনো নাম) |
| **Region** | `Singapore` |
| **Branch** | `master` |
| **Runtime** | `Node` |
| **Build Command** | `cd frontend && npm install && npm run build && cd ../backend && npm install` |
| **Start Command** | `cd backend && node server.js` |
| **Plan** | **Free** ✅ |

### ✅ Environment Variables (উপায় ১)

```
NODE_ENV=production
MONGO_URI=mongodb+srv://habib:BuWmOGivWMj6GDG5@e-commerce.oe7monp.mongodb.net/shopnest
JWT_SECRET=2a54a028e6528172913825d699646bc5
CLOUDINARY_CLOUD_NAME=dqgg3rhzp
CLOUDINARY_API_KEY=644829923434931
CLOUDINARY_API_SECRET=77o_YyL_ZS2uS1aWtOFeu5GdqqQ
CURRENCY=BDT
GMAIL_USER=mohammadhabib42730@gmail.com
GMAIL_PASS=kchusnquxakiynxi
FRONTEND_URL=https://shopnest-app.onrender.com
```

---

## উপায় ২: আলাদা আলাদা (Backend Web Service + Frontend Static Site)

এই উপায়ে **Backend** এবং **Frontend** আলাদা আলাদা URL-এ চলবে। যেমন:
- Backend: `https://shopnest-api.onrender.com`
- Frontend: `https://shopnest-frontend.onrender.com`

### প্রয়োজনীয় পরিবর্তন:

Frontend-এ API কল করার জন্য আমরা `api.js` ফাইল তৈরি করেছি। Render-এ ডিপ্লয় করার সময় **REACT_APP_API_URL** Environment Variable সেট করে দিলেই সব API কল ব্যাকএন্ডের দিকে যাবে।

---

### ✅ Step 1: Backend Deploy করুন (Web Service)

**Render Dashboard → New + → Web Service → আপনার GitHub repo সিলেক্ট করুন**

| Setting | Value |
|---------|-------|
| **Name** | `shopnest-api` |
| **Region** | `Singapore` |
| **Branch** | `master` |
| **Runtime** | `Node` |
| **Build Command** | `cd backend && npm install` |
| **Start Command** | `cd backend && node server.js` |
| **Plan** | **Free** ✅ |

### ✅ Environment Variables (Backend এর জন্য)

```
NODE_ENV=production
PORT=10000 (Render auto set করবে)
MONGO_URI=mongodb+srv://habib:BuWmOGivWMj6GDG5@e-commerce.oe7monp.mongodb.net/shopnest
JWT_SECRET=2a54a028e6528172913825d699646bc5
CLOUDINARY_CLOUD_NAME=dqgg3rhzp
CLOUDINARY_API_KEY=644829923434931
CLOUDINARY_API_SECRET=77o_YyL_ZS2uS1aWtOFeu5GdqqQ
CURRENCY=BDT
GMAIL_USER=mohammadhabib42730@gmail.com
GMAIL_PASS=kchusnquxakiynxi
FRONTEND_URL=https://shopnest-frontend.onrender.com (Frontend deploy করার পর URL দিন)
CORS_ORIGIN=https://shopnest-frontend.onrender.com (Frontend এর URL)
```

**ডিপ্লয় হবার পর URL কপি করে রাখুন:** যেমন `https://shopnest-api.onrender.com`

---

### ✅ Step 2: Frontend Deploy করুন (Static Site)

আগে `backend/server.js` থেকে frontend serve করার কোডটা সরিয়ে নিতে হবে (কারণ Backend আলাদা, Frontend আলাদা):

**backend/server.js** থেকে এই অংশটুকু সরিয়ে ফেলুন বা কমেন্ট করুন:
```javascript
// এই অংশটুকু সরিয়ে দিন বা কমেন্ট করুন:
// if (process.env.NODE_ENV === 'production') {
//   app.use(express.static(path.join(__dirname, '../frontend/build')));
//   app.use((req, res) => {
//     res.sendFile(path.resolve(__dirname, '../frontend/build/index.html'));
//   });
// }
```

**Render Dashboard → New + → Static Site → আপনার GitHub repo সিলেক্ট করুন**

| Setting | Value |
|---------|-------|
| **Name** | `shopnest-frontend` |
| **Branch** | `master` |
| **Root Directory** | `frontend` |
| **Build Command** | `npm install && npm run build` |
| **Publish Directory** | `build` |
| **Plan** | **Free** ✅ |

### ✅ Environment Variables (Frontend এর জন্য)

```
REACT_APP_API_URL=https://shopnest-api.onrender.com
```

**এই Environment Variable টি সবচেয়ে গুরুত্বপূর্ণ!** এটা না দিলে Frontend Backend এর সাথে connect করতে পারবে না।

`REACT_APP_API_URL` এর value হবে Step 1 এ Backend deploy করার পর Render থেকে পাওয়া URL টি।

---

### ✅ Step 3: CORS Update (Backend CORS)

Backend deploy হওয়ার পর, `backend/server.js` এ CORS origin আপডেট করুন:

```javascript
app.use(cors({
  origin: [
    'http://localhost:3000', 
    'https://shopnest-frontend.onrender.com',  // আপনার Frontend URL
    process.env.CORS_ORIGIN
  ],
  credentials: true
}));
```

তারপর Backend এ 다시 Deploy বাটন ক্লিক করুন।

---

### ✅ Step 4: Complete Setup

| Service | URL | উদাহরণ |
|---------|-----|--------|
| **Backend API** | `https://shopnest-api.onrender.com` | API endpoints |
| **Frontend** | `https://shopnest-frontend.onrender.com` | ইউজাররা এখানে visit করবে |
| **Admin Login** | `https://shopnest-frontend.onrender.com/login` | Email: `admin@shopnest.com`, Pass: `password123` |

---

## উপায় ১ vs উপায় ২ — কোনটা বেছে নেবেন?

| বিষয় | উপায় ১ (একসাথে) | উপায় ২ (আলাদা) |
|-------|-----------------|----------------|
| **কমপ্লেক্সিটি** | সহজ ⭐ | কিছুটা জটিল |
| **ফ্রি টিয়ার** | ✅ | ✅ (দুইটা ফ্রি service) |
| **পারফরম্যান্স** | ভালো | **উত্তম** (Static CDN) |
| **স্কেল করা** | কঠিন | সহজ |
| **রিকমেন্ডেশন** | **শুরুর জন্য** 🥇 | **প্রফেশনাল প্রোজেক্টের জন্য** 🥇 |

### 🔥 রিকমেন্ডেশন:
- **প্রথমবার Render ব্যবহার করলে উপায় ১** ব্যবহার করুন — ১০ মিনিটে হয়ে যাবে
- **প্রফেশনাল প্রোজেক্টের জন্য উপায় ২** ব্যবহার করুন — বেশি পারফরম্যান্স ও স্কেলেবল

---

## Troubleshooting

**Q: Frontend এ API কল কাজ করছে না?**
→ Frontend এর Environment Variable `REACT_APP_API_URL` সঠিকভাবে সেট করেছেন কিনা চেক করুন

**Q: CORS error আসছে?**
→ Backend এর CORS-এ Frontend URL টা যোগ করেছেন কিনা চেক করুন

**Q: MongoDB connection error?**
→ `MONGO_URI` ঠিকমতো সেট করেছেন কিনা চেক করুন (IP whitelist করার প্রয়োজন হতে পারে)

**Q: Build fail হচ্ছে?**
→ Render build log চেক করুন। সাধারণত Node version mismatch বা missing dependency এর জন্য হয়।

---

<div align="center">
  <p>Built by <strong>Mohammad Habib</strong> — Bangladesh</p>
</div>