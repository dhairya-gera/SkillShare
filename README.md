# SkillShare

SkillShare is a React and Vite college project for a campus skill exchange. Students can post what they need or offer, respond to each other's posts, bookmark posts, and track demo credits. The dashboard shows all campus posts, including your own. The author sees responses under **Profile → My Posts**.

## Run locally

Use a current Node.js LTS release with npm. From the project folder, run:

```sh
npm ci
npm run dev
```

Sign in as `aman@mail.edu.in`, `priya@mail.edu.in`, or `sneha@mail.edu.in` with `Skill123`. You can also sign up with a name, an email ending in `@mail.edu.in`, and a password of at least six characters that contains a letter and a number.

Open the app in two tabs of the same browser profile and sign in with different accounts. Publish a post in one tab and respond in the other. Each tab remembers its own session in `sessionStorage`; the accounts, posts, responses and balances are shared through that browser profile's `localStorage`. Use demo passwords. Cash-outs are simulated.

## Credits

| Action | Effect |
| --- | --- |
| Create an account | Start with 200 credits |
| Take offered help | Spend 20 credits |
| Offer help on a request | Earn 10 credits |
| Cancel a connection | Reverse its credit change. Your balance cannot go below zero. |
| Simulate cash-out | Spend at least 50 credits at ₹0.50 each |

## Routes

| URL | Purpose |
| --- | --- |
| `/login` | Log in or sign up |
| `/how-it-works` | Public walkthrough and FAQ |
| `/` | Dashboard and campus feed |
| `/posts/:postId` | Post details and actions |
| `/credits` | Credit history and simulated UPI cash-out |
| `/profile` | Profile overview |
| `/profile/my-posts` | Your posts and their responses |
| `/profile/connections` | Posts you responded to |
| `/profile/saved` | Bookmarked posts |
| Other URLs | 404 page |

## APIs

- **Starter posts.** `GET /api/posts` supplies the initial feed on the first visit. Use a fresh browser profile to see the request in DevTools → Network. The app offers **Try again** when loading fails and keeps subsequent posts and responses in browser storage.

## React concepts

- `AuthContext` handles signup, login and logout. `ThemeContext` remembers the selected theme and updates the document. `CampusContext` owns posts, saved posts, responses, and credit actions. `ToastContext` shows messages that dismiss automatically. `ConfirmDialog.jsx` asks before cancelling a connection.
- `useState` holds form and app data. `useEffect` handles browser storage, theme changes and API requests. `useLocalStorage` remembers the dashboard category.
- `useMemo` reuses the dashboard's filtered results and Context values. `useCallback` keeps the actions passed to post cards stable. `useRef` focuses the email field and create-post description. `React.memo` wraps `PostCard.jsx`.
- `App.jsx` uses React Router for protected, nested and dynamic routes. `lazy` and `Suspense` load the profile, post details, credit, how-it-works and 404 pages as separate build chunks with a loading message.

## Checks

```sh
npm run lint
npm run build
npm test
npm run preview
```

The tests check login, signup, post validation, credit conversion, and publishing a post to the homepage. To run the tests, use Node.js 24 LTS (24.15.0 or newer) or Node.js 26 or newer. The Vite dev server and preview both serve `/api/posts`. `vercel.json` configures routing for a Vercel deployment.

## Project structure

```text
SkillShare/
├── api/                 # Starter posts REST endpoint
├── public/              # App logo and favicon
├── src/
│   ├── __tests__/       # Basic validation, credit, and homepage tests
│   ├── components/      # Pages, forms, post cards, toast and dialog
│   ├── context/         # Auth, theme, campus and toast providers
│   ├── data/            # Storage, seed posts, categories and credit rules
│   ├── hooks/           # useLocalStorage
│   ├── utils/           # Shared form validation
│   ├── App.jsx          # Routes and startup screen
│   ├── App.css          # Theme and component styles
│   ├── index.css        # Base styles
│   └── main.jsx         # React, BrowserRouter and provider setup
├── index.html
├── vite.config.js       # Vite and local API setup
├── eslint.config.js
├── package.json
└── vercel.json
```

By [Dhairya Gera](https://github.com/dhairya-gera), [Dhruv Bajaj](https://github.com/idhruvbajaj), and [Vansham Bansal](https://github.com/Vansham01-ship-it).
