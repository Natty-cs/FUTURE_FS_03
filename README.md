# ☕ Kibco Coffee

The digital home of **Kibco Coffee** — an artisanal Ethiopian coffee house located in the heart of Axum, Tigray. This platform is designed to bridge the gap between traditional Ethiopian coffee culture and a modern digital experience.

> *"Three rounds. One Jebena. Shared slowly."*

---

## ✨ Features

- **Traditional & Modern**: A layout that highlights both the sacred *Buna Ceremony* and the precision of a modern Espresso Bar.
- **Premium Aesthetics**: Built with a custom design system using earthy, warm tones and high-end typography (Fraunces & Inter).
- **Dark Mode Excellence**: A fully immersive dark mode that respects system preferences and persists via `localStorage`.
- **Performance First**: Built with Next.js 16 and React 19 for blazing-fast load times and smooth transitions.
- **Content-Driven**: Managed via a centralized `lib/site-data.ts`, making menu and business updates simple and non-technical.
- **Functional Contact System**: Integrated with **Resend** for reliable email delivery directly to the Kibco team.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Email**: [Resend](https://resend.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fonts**: Google Fonts (Fraunces, Inter)

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.17 or later
- A Resend API Key (for the contact form)

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally
```bash
npm run dev
```
Navigate to `http://localhost:3000` to view the site.

---

## 📖 Content Management

To update the menu prices, phone numbers, or gallery images, you do not need to edit any components. Simply modify:

`lib/site-data.ts`

This file acts as the "Single Source of Truth" for all business information.

---

## 📧 Email Configuration (Resend)

To move out of "Testing Mode" and send emails to any address:
1. Verify your domain (e.g., `kibco.coffee`) in the [Resend Dashboard](https://resend.com/domains).
2. Update the `from` address in `app/api/contact/route.ts` to match your verified domain.
3. Add your `RESEND_API_KEY` to your production environment (e.g., Vercel).

---

## 🗺️ Project Map

```text
kibco_coffee/
├── app/                      # Next.js 15 App Router
│   ├── about/                # Kibco story and heritage
│   ├── api/                  # Serverless functions (Resend Email API)
│   ├── contact/              # Interactive contact page
│   ├── gallery/              # Visual experience & cafe ambiance
│   ├── menu/                 # Dynamic digital menu
│   ├── globals.css           # Design system & custom Tailwind layers
│   ├── layout.tsx            # Global state, fonts, and root structure
│   └── page.tsx              # Immersive landing page experience
├── components/               # Modular React components
│   ├── ui/                   # Primitive design system components
│   ├── contact-form.tsx      # Form logic with validation & email integration
│   ├── fade-in.tsx           # Motion & entrance animations
│   ├── floating-actions.tsx  # Dynamic UI floating elements
│   ├── site-header.tsx       # Semantic navigation & branding
│   └── site-footer.tsx       # Informational footer & social links
├── lib/                      # Core logic and configuration
│   ├── site-data.ts          # Centralized content management (Menu, SEO, Info)
│   └── utils.ts              # Global utility functions
├── public/                   # Optimized static assets
│   └── images/               # High-fidelity cafe & coffee photography
└── next.config.ts            # Framework orchestration
```


---

## 📜 License

© 2026 Kibco Coffee, Axum, Tigray, Ethiopia. All rights reserved.

