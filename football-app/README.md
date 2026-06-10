# 🎬 Football Story Generator

Generate viral TikTok/YouTube Shorts football animation scripts automatically.

---

## 🚀 Deploy on Vercel (5 دقائق)

### الخطوة 1 — حمل وفتح المشروع
1. فك ضغط الملف المحمل
2. افتح Terminal/CMD داخل فولدر المشروع

### الخطوة 2 — رفع على GitHub
```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/USERNAME/football-story-generator.git
git push -u origin main
```

### الخطوة 3 — Deploy على Vercel
1. روح لـ https://vercel.com وسجل دخول بـ GitHub
2. اضغط **"New Project"**
3. اختار الـ repo اللي رفعتيه
4. في **Environment Variables** زيد:
   ```
   Name:  ANTHROPIC_API_KEY
   Value: sk-ant-xxxxxxxxxxxxxxxxxx
   ```
5. اضغط **Deploy** — خلاص! 🎉

---

## 🚀 Deploy على Netlify

1. روح لـ https://netlify.com
2. اضغط **"Add new site"** → **"Import from Git"**
3. اختار الـ repo
4. في **Environment variables** زيد `ANTHROPIC_API_KEY`
5. اضغط **Deploy**

---

## 💻 تشغيل محلي (للتجربة)

```bash
# 1. نسخ ملف البيئة
cp .env.example .env.local

# 2. حط API key ديالك في .env.local
# ANTHROPIC_API_KEY=sk-ant-...

# 3. تنصيب الـ packages
npm install

# 4. تشغيل
npm run dev
```

ثم افتح: http://localhost:3000

---

## 🔑 كيفاش تحصل على Anthropic API Key

1. روح لـ https://console.anthropic.com
2. سجل أو ادخل لحسابك
3. API Keys → Create Key
4. نسخ الـ key وحطه في Environment Variables

---

## 📁 هيكل المشروع

```
football-app/
├── src/
│   └── app/
│       ├── api/
│       │   └── generate/
│       │       └── route.js     ← Server-side API (API key مخبي هنا)
│       ├── page.js              ← الواجهة الكاملة
│       └── layout.js
├── .env.example                 ← نموذج ملف البيئة
├── .gitignore                   ← يخبي .env.local عن GitHub
├── next.config.js
└── package.json
```

---

## ⚠️ مهم — الأمان

- **لا ترفع .env.local على GitHub أبداً** — الـ .gitignore يحميك
- API key ديالك يبقا في السيرفر فقط — المستخدمين ما يشوفوهش أبداً
