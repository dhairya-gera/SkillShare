<div align="center">

# 🎓 SkillShare

### The peer-to-peer campus marketplace for micro-help and skill exchange.

**Ask for help. Offer your skills. Earn credits. Build your campus community.**

<br />

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-Build-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-Routing-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-Linted-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

[Features](#-features) · [How It Works](#-how-it-works) · [Getting Started](#-getting-started) · [Routes](#-routes) · [Project Structure](#-project-structure) · [Roadmap](#-roadmap)

</div>

---

## ✨ Overview

University life runs on favours: someone who can explain thermodynamics, debug a stubborn error, design a poster, or proofread an essay. **SkillShare** turns those favours into a structured, rewarding exchange.

Students post what they need or what they can offer, connect with each other, and move **credits** around the platform, so helping out is always worth it and asking for help is always fair.

> **Note:** SkillShare is a frontend-only project. It uses `localStorage` in place of a backend, and cash-outs are simulated. No real money moves.

---

## 🚀 Features

| | Feature | Description |
|---|---|---|
| 🔐 | **College-email auth** | Sign up and log in with a verified `@mail.edu.in` address |
| 📰 | **Live dashboard** | Browse every help request and skill offer from your campus |
| 🔎 | **Search and filter** | Find posts by name or keyword, and narrow by category |
| ✍️ | **Full post management** | Create, save, and delete your own posts |
| 🤝 | **Connections** | Connect with another student directly from a post |
| 💰 | **Credit economy** | Earn credits by helping, spend them when you need help |
| 💸 | **UPI cash-out (demo)** | Convert credits to rupees through a simulated UPI payout |
| 👤 | **Rich profiles** | Overview, your posts, connections, and saved posts in one place |
| 🌗 | **Light and dark mode** | Follows your device theme on first visit, then remembers your choice |
| 📱 | **Fully responsive** | Built for phones, tablets, and laptops |
| 🔍 | **SEO ready** | Per-route meta tags, Open Graph, Twitter cards, sitemap, and FAQ structured data |

---

## 🔄 How It Works

```mermaid
flowchart LR
    A[🧑‍🎓 Sign up<br/>+200 credits] --> B{What do you need?}
    B -->|I can help| C[Offer help<br/>+10 credits]
    B -->|I need help| D[Take offered help<br/>-20 credits]
    C --> E[💰 Credit balance]
    D --> E
    E -->|50+ credits| F[💸 Cash out via UPI]
```

### The credit economy

| Action | Credits |
|---|:---:|
| 🎁 New user welcome bonus | **+200** |
| 🙋 Offering help | **+10** |
| 🆘 Taking offered help | **−20** |
| 💸 Conversion rate | **1 credit = ₹0.50** |
| 🏦 Minimum cash-out | **50 credits** |

Every earn, spend, and cash-out is recorded in your credit history. All values live in a single file, `src/data/credits.js`, so tuning the economy takes seconds.

---

## 🛠 Tech Stack

- **React**: component-based UI
- **Vite**: lightning-fast dev server and optimized builds
- **React Router**: protected routes, nested profile pages, and dynamic post pages
- **CSS variables**: theming for light and dark mode
- **localStorage**: client-side persistence for accounts, posts, credits, and theme
- **ESLint**: code quality
- **Vercel**: deployment with SPA routing via `vercel.json`

### React concepts showcased

- Components, JSX, and props
- `useState` and `useEffect` for theme handling, modal keyboard support, and page SEO tags
- `useRef` for auto-focus in the post modal
- Controlled forms with validation
- Button and input event handling
- Protected routes, nested routes, and dynamic route params

---

## 🏁 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (bundled with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/dhairya-gera/SkillShare.git

# 2. Move into the project
cd SkillShare

# 3. Install dependencies
npm install

# 4. Start the dev server
npm run dev
```

Open the local URL printed in your terminal (usually `http://localhost:5173`).

### Production build

```bash
npm run build
```

### Quick login guide

1. Go to `/login` and **sign up** with an email ending in `@mail.edu.in`, for example `you@mail.edu.in`.
2. Choose a password with **at least 6 characters**.
3. **Log in** with the same credentials. Accounts are stored in your browser's `localStorage`.

---

## 🗺 Routes

| Route | Access | Description |
|---|:---:|---|
| `/login` | 🌍 Public | Login and signup |
| `/how-it-works` | 🌍 Public | Guide with steps, credit rules, and FAQ |
| `/` | 🔒 Private | Dashboard with all posts |
| `/posts/:postId` | 🔒 Private | Details of a single post |
| `/credits` | 🔒 Private | Balance, UPI cash-out, and credit history |
| `/profile` | 🔒 Private | Profile overview |
| `/profile/my-posts` | 🔒 Private | Posts you created |
| `/profile/connections` | 🔒 Private | Posts you connected on |
| `/profile/saved` | 🔒 Private | Posts you saved |

---

## 📁 Project Structure

```
SkillShare/
├── public/                  # Favicons, share image, robots.txt, sitemap.xml, manifest
├── src/
│   ├── components/          # Pages and reusable UI components
│   ├── data/                # Starter posts, categories, and credit rules
│   ├── App.jsx              # App state and route definitions
│   ├── App.css              # Application styles and theme variables
│   ├── index.css            # Base styles
│   └── main.jsx             # React and router entry point
├── index.html               # HTML shell with SEO and social meta tags
├── vite.config.js           # Vite configuration
├── vercel.json              # Vercel deployment config
└── eslint.config.js         # Lint rules
```

---

## 🌗 Theming

The theme toggle lives in the navbar and on the login page. Colors are defined as CSS variables in `App.css` and switched by setting `<html data-theme="dark">`. The first visit follows your device preference, and every visit after that remembers your choice.

---

## 🔍 SEO

- `index.html` ships with the title, description, Open Graph, and Twitter tags.
- `PageMeta.jsx` updates the title, description, canonical link, and robots tag on every route. Private pages are marked `noindex`.
- `/how-it-works` is public and includes **FAQ structured data**.

**Before deploying**, replace `https://skill-share-beta.vercel.app/login` with your real URL in:

- `.env`
- `public/robots.txt`
- `public/sitemap.xml`

---

## ☁️ Deployment

SkillShare is configured for one-click deployment on **Vercel**:

1. Push your repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Keep the defaults (Vite is auto-detected) and deploy.

`vercel.json` handles client-side routing so deep links like `/posts/3` work on refresh.

---

## 🧭 Roadmap

- [ ] Real backend and authentication (Node/Express or Firebase/Supabase)
- [ ] Real-time chat between connected students
- [ ] Ratings and reviews after each exchange
- [ ] Skill badges and a campus leaderboard
- [ ] Notifications for new connections and matching posts
- [ ] Multi-campus support

---

## 🤝 Contributing

Contributions, ideas, and bug reports are welcome.

1. Fork the project
2. Create your branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m "Add amazing feature"`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a pull request

---

## ⚠️ Disclaimer

SkillShare is a frontend college project. There is no real backend, no real authentication, and no real payments. Cash-outs are for demonstration only.

---

<div align="center">

### Built with ☕ and React by [Dhairya Gera](https://github.com/dhairya-gera)

If you like this project, drop a ⭐ on the repo. It means a lot!

</div>
