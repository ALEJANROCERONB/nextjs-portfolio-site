<div align="center">

# 🌐 Personal Portfolio — Next.js 14

**Animated developer portfolio with App Router, Framer Motion and a working contact form**

[![Next.js](https://img.shields.io/badge/Next.js-14-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" alt="-----------------------------------------------------" />

</div>

## ✨ Features

- ⚡ **App Router** — Next.js 14 with server and client components
- 🎬 **Framer Motion** — scroll-triggered animations and hero entrance
- 📧 **Contact form** — API Route using Nodemailer (server-side, no third party)
- 🌙 **Dark mode** — Tailwind dark class strategy
- 📱 **Fully responsive** — mobile-first layout
- 🚀 **Vercel-ready** — zero config deploy

## 📄 Sections

| Section | Description |
|---------|-------------|
| Hero | Animated intro with name, title and CTA |
| Skills | Tech stack icons / badges |
| Projects | Cards linking to live demos and GitHub |
| Contact | Form with email delivery via Nodemailer |

## 🛠️ Tech Stack

Next.js 14 · TypeScript · Tailwind CSS · Framer Motion · Nodemailer

## 🚀 Getting Started

```bash
npm install
cp .env.example .env
# Set SMTP_HOST, SMTP_USER, SMTP_PASS, CONTACT_TO

npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🌍 Deploy

```bash
# Vercel (recommended)
npx vercel --prod

# Docker
docker build -t portfolio . && docker run -p 3000:3000 portfolio
```

---

<div align="center">
Made with ❤️ by <a href="https://alejandrocerondev.com">Alejandro Cerón</a>
</div>
