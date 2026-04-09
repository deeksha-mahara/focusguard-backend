# 🚀 FocusGuard Backend

A minimal, production-ready backend for the **FocusGuard Chrome Extension** that enables **cloud sync of user data across devices**.

---

## 🧠 Overview

The FocusGuard backend provides APIs to store and retrieve user-specific data such as:

* Blocked websites (blocklist)
* Focus schedules
* Productivity statistics

It is built using:

* **Node.js + Express**
* **Supabase (PostgreSQL + Auth-ready)**
* **Deployed on Vercel**

---

## 🏗️ Architecture

```
Chrome Extension (Frontend)
        ↓
   Vercel API (Backend)
        ↓
   Supabase Database
```

---

## ⚙️ Tech Stack

* Node.js
* Express.js
* Supabase (Database)
* Vercel (Deployment)

---

## 📦 Features

* ✅ Save user data (blocklist, schedule, stats)
* ✅ Load user data by email
* ✅ Upsert logic (create/update automatically)
* ✅ JSON-based flexible storage (using JSONB)
* ✅ Lightweight and fast API
* ✅ Ready for serverless deployment

---

## 📁 Project Structure

```
focusguard-backend/
│
├── config/
│   └── supabase.js        # Supabase client setup
│
├── controllers/
│   └── userController.js  # API logic
│
├── routes/
│   └── userRoutes.js      # API routes
│
├── server.js              # Entry point
├── .env                   # Environment variables (ignored)
├── .env.example           # Example env file
└── package.json
```

---

## 🔑 Environment Variables

Create a `.env` file:

```
SUPABASE_URL=your-project-url
SUPABASE_ANON_KEY=your-anon-key
PORT=3000
NODE_ENV=development
```

You can find these in **Supabase → Settings → API**

---

## 🧱 Database Setup

Run this SQL in Supabase:

```
CREATE TABLE users_data (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  email text UNIQUE NOT NULL,
  blocklist jsonb DEFAULT '[]'::jsonb,
  schedule jsonb DEFAULT '{}'::jsonb,
  stats jsonb DEFAULT '{}'::jsonb,
  updated_at timestamp DEFAULT now()
);
```

---

## 🔌 API Endpoints

### 📥 Save Data

**POST** `/api/save`

**Body:**

```json
{
  "email": "user@example.com",
  "blocklist": ["youtube.com"],
  "schedule": { "mon": ["9-12"] },
  "stats": { "blockedCount": 5 }
}
```

**Behavior:**

* Creates new user OR updates existing (upsert)

---

### 📤 Load Data

**GET** `/api/load?email=user@example.com`

**Response:**

```json
{
  "email": "user@example.com",
  "blocklist": [...],
  "schedule": {...},
  "stats": {...},
  "updated_at": "..."
}
```

---

## ▶️ Run Locally

```bash
npm install
npm run dev
```

Server runs at:

```
http://localhost:3000
```

---

## 🌐 Deployment

Deployed using Vercel:

1. Push repo to GitHub
2. Import project into Vercel
3. Add environment variables
4. Deploy

---

## 🔒 Security Notes

* `.env` is ignored via `.gitignore`
* Uses Supabase anon key (safe for public use with proper rules)
* CORS enabled for Chrome extension requests

---

## 🚀 Future Improvements

* User authentication (Supabase Auth)
* Rate limiting
* Data encryption
* Multi-user analytics
* Real-time sync

---

## 🤝 Contribution

This backend is part of the **FocusGuard ecosystem**. Contributions and improvements are welcome.

---

## 📌 Author

Built by **Deeksha**
A full-stack Chrome extension project for productivity and focus enhancement 💪

---

## ⭐ If you like this project

Give it a star ⭐ and share it!
