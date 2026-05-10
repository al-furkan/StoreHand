This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# 🛍️ StoreHand - সামাজিক মার্কেটপ্লেস

StoreHand হল একটি ফেসবুকের মতো সামাজিক মার্কেটপ্লেস অ্যাপ্লিকেশন।

---

## 🚀 ফিচার সমূহ

- ✅ রেজিস্ট্রেশন ও লগইন (JWT)
- ✅ পোস্ট করুন, লাইক ও মন্তব্য
- ✅ স্টোরি (২৪ ঘন্টা)
- ✅ ফলো/আনফলো সিস্টেম
- ✅ বন্ধু রিকোয়েস্ট
- ✅ রিয়েল-টাইম মেসেজিং
- ✅ মার্কেটপ্লেস (পণ্য কেনা-বেচা)
- ✅ নোটিফিকেশন সিস্টেম
- ✅ প্রোফাইল সম্পাদনা
- ✅ ছবি আপলোড (Cloudinary)

---

## 🛠️ সেটআপ করুন (ধাপে ধাপে)

### ধাপ ১: নির্ভরতা ইনস্টল

```bash
npm install
```

### ধাপ ২: Environment Variables সেটআপ

`.env.local.example` ফাইলটি কপি করুন:

```bash
cp .env.local.example .env.local
```

এরপর `.env.local` ফাইলটি সম্পাদনা করুন।

---

## 🔑 FREE সার্ভিস সেটআপ

### 1️⃣ MongoDB Atlas (বিনামূল্যে ডেটাবেজ)

1. https://www.mongodb.com/atlas এ যান
2. **"Try Free"** বাটনে ক্লিক করুন
3. অ্যাকাউন্ট তৈরি করুন
4. **"Create a cluster"** → **M0 Free** নির্বাচন করুন
5. Username ও Password তৈরি করুন
6. **"Connect"** → **"Drivers"** → Connection string কপি করুন
7. `.env.local` এ `MONGODB_URI` এ পেস্ট করুন

```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/storehand
```

### 2️⃣ Cloudinary (বিনামূল্যে ছবি আপলোড)

1. https://cloudinary.com এ যান
2. **"Sign Up For Free"** করুন
3. Dashboard থেকে **Cloud Name, API Key, API Secret** কপি করুন
4. `.env.local` এ যোগ করুন:

```
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### 3️⃣ JWT Secret

যেকোনো র্যান্ডম স্ট্রিং ব্যবহার করুন:

```
JWT_SECRET=storehand_my_very_secret_key_2025_xyz
```

---

## ▶️ লোকালে রান করুন

```bash
npm run dev
```

ব্রাউজারে যান: **http://localhost:3000**

---

## 🌐 ফ্রিতে লাইভ করুন (Vercel)

### ধাপ ১: GitHub এ আপলোড করুন

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your_username/storehand.git
git push -u origin main
```

### ধাপ ২: Vercel এ ডিপ্লয় করুন

1. https://vercel.com এ যান (বিনামূল্যে অ্যাকাউন্ট)
2. **"Add New Project"** ক্লিক করুন
3. GitHub থেকে আপনার repo নির্বাচন করুন
4. **"Environment Variables"** সেকশনে `.env.local` এর সব ভ্যারিয়েবল যোগ করুন
5. **"Deploy"** ক্লিক করুন

🎉 আপনার সাইট লাইভ হয়ে যাবে! যেমন: `https://storehand.vercel.app`

---

## 📁 প্রজেক্ট স্ট্রাকচার

```
storehand/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/       # লগইন, রেজিস্ট্রেশন, লগআউট
│   │   │   ├── posts/      # পোস্ট CRUD
│   │   │   ├── stories/    # স্টোরি
│   │   │   ├── messages/   # মেসেজিং
│   │   │   ├── products/   # মার্কেটপ্লেস
│   │   │   ├── users/      # ব্যবহারকারী
│   │   │   ├── follow/     # ফলো সিস্টেম
│   │   │   ├── friends/    # বন্ধু সিস্টেম
│   │   │   ├── notifications/ # নোটিফিকেশন
│   │   │   └── upload/     # ছবি আপলোড
│   │   ├── home/           # হোম পেজ
│   │   ├── login/          # লগইন পেজ
│   │   ├── register/       # রেজিস্ট্রেশন পেজ
│   │   ├── profile/[id]/   # প্রোফাইল পেজ
│   │   ├── messages/       # মেসেজ লিস্ট
│   │   ├── messages/[id]/  # চ্যাট পেজ
│   │   ├── marketplace/    # মার্কেটপ্লেস
│   │   └── marketplace/[id]/ # পণ্য বিস্তারিত
│   ├── components/
│   │   ├── layout/Navbar   # নেভিগেশন বার
│   │   ├── post/           # পোস্ট কম্পোনেন্ট
│   │   └── story/          # স্টোরি কম্পোনেন্ট
│   ├── models/             # MongoDB মডেল
│   ├── lib/                # ইউটিলিটি ফাংশন
│   ├── store/              # Zustand স্টোর
│   └── hooks/              # কাস্টম হুক
├── .env.local.example
├── next.config.js
├── tailwind.config.js
└── package.json
```

---

## 🔧 API রেফারেন্স

| Endpoint | Method | বিবরণ |
|----------|--------|-------|
| `/api/auth/register` | POST | নতুন অ্যাকাউন্ট |
| `/api/auth/login` | POST | লগইন |
| `/api/auth/logout` | POST | লগআউট |
| `/api/auth/me` | GET | বর্তমান ব্যবহারকারী |
| `/api/posts` | GET/POST | পোস্ট তালিকা / নতুন পোস্ট |
| `/api/posts/:id` | POST/DELETE | লাইক/কমেন্ট / পোস্ট মুছুন |
| `/api/stories` | GET/POST | স্টোরি |
| `/api/messages` | GET/POST | কথোপকথন / মেসেজ পাঠান |
| `/api/messages/:id` | GET | নির্দিষ্ট ব্যক্তির মেসেজ |
| `/api/products` | GET/POST | পণ্য তালিকা / নতুন পণ্য |
| `/api/products/:id` | GET/POST | পণ্য বিস্তারিত / সেভ |
| `/api/users` | GET | ব্যবহারকারী খুঁজুন |
| `/api/users/:id` | GET/PUT | প্রোফাইল / আপডেট |
| `/api/follow` | POST | ফলো/আনফলো |
| `/api/friends` | POST | বন্ধু রিকোয়েস্ট |
| `/api/notifications` | GET/PUT | নোটিফিকেশন |
| `/api/upload` | POST | ছবি আপলোড |

---

**তৈরি করা হয়েছে Next.js 15 + MongoDB + Tailwind CSS দিয়ে ❤️**#   S t o r e H a n d  
 