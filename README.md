# nextjs_demo_app

Demo **Next.js 14** site (**TypeScript**, **App Router**, **Tailwind CSS**) for testing deploy flows that run `npm install` and `npm run build`.

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm start        # production server after build
npm run lint
```

## Routes

| Path | Description |
|------|-------------|
| `/` | Home |
| `/about` | About |
| `/contact` | Contact |
| `/api/status` | JSON status payload |

## Stack

- Next.js 14.2
- React 18
- TypeScript 5
- Tailwind CSS 3
- ESLint (`next/core-web-vitals`)
