# For Sahista, with love ❤️

A mobile-first birthday quiz and love-story website built with Vite, React, TypeScript, Tailwind CSS, Framer Motion and canvas-confetti. It is a static frontend; there is no backend, database, or account system.

## 1. Requirements

- Node.js 18.18+ (Node 20 LTS recommended)
- npm

Check your versions:

```bash
node -v
npm -v
```

## 2. Run locally

Open a terminal in the project folder and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). Test it in your phone browser using your computer's LAN IP if both devices are on the same Wi-Fi. Vite can expose the dev server with:

```bash
npm run dev -- --host 0.0.0.0
```

## 3. Personalise the website

**All editable text and content is in `src/data/content.ts`.** Update:

- `herName` and `myName`
- Intro text and labels
- The eight questions, four options per question, and each memory thought
- `finalLetter`, closing line and sign-off
- `photos` with image paths
- `musicPath` if you use a different filename

The quiz currently uses placeholder multiple-choice options based on the story details supplied. Replace any option that doesn't match your real memories. All answers are accepted warmly; there is no scoring.

### Add photographs

1. Copy optimised JPG/WebP photos into `public/photos/`.
2. Add their public paths to `photos` in `src/data/content.ts`, for example:

```ts
photos: ['/photos/2014-memory.webp', '/photos/our-engagement.jpg'] as string[],
```

Use compressed images around 200–500 KB each where practical. The gallery appears automatically when at least one path is supplied.

### Add background music

1. Use an audio file you have the right to use, such as a song you own or have permission to share.
2. The current song is at `public/music/Aarzu.mp3`; change `musicPath` in `src/data/content.ts` if you replace it.
3. The site does not autoplay. Sahista must press **Play music**.

## 4. Production build

```bash
npm run build
npm run preview
```

Vite outputs the static site to `dist/`.

## 5. Deploy to GitHub Pages

The GitHub Actions workflow builds the production site and publishes `dist` whenever you push to the `master` branch. It does not run the Vite development server.

1. Push this project to `https://github.com/kingnstar/sahista_birthday`.
2. In the repository, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**.
3. Open the **Actions** tab. The first deployment starts after a push to `master`; you can also run **Deploy to GitHub Pages** manually with **Run workflow**.
4. Once the workflow succeeds, open the Pages URL shown in the deployment job. It will be `https://kingnstar.github.io/sahista_birthday/`.

GitHub Actions installs dependencies with `npm ci`, runs `npm run build`, and deploys the generated `dist/` folder. For local development, continue using `npm run dev`.

## 6. Deploy to Vercel

### Option A: GitHub (recommended)

1. Create a GitHub repository and push this project.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the repository.
4. Framework preset: **Vite**.
5. Build command: `npm run build`.
6. Output directory: `dist`.
7. Select **Deploy**. No environment variables are required.

### Option B: Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts. For a production deployment:

```bash
vercel --prod
```

## 7. Accessibility and privacy notes

- Keyboard-operable buttons and visible focus indicators are included.
- The UI respects `prefers-reduced-motion` for the main transitions and typewriter effect.
- Quiz answers are held only in browser memory and are not sent to a server.
- Avoid putting private or sensitive photographs on a public deployment unless you are comfortable with anyone holding the link viewing them. Use Vercel access protection or another private hosting approach if needed.

## Project structure

```text
src/
  components/   Reusable screens and UI components
  data/         All editable story content
  App.tsx       Flow/state orchestration
  main.tsx      React entry point
  index.css     Tailwind layers and global styling
public/
  photos/       Add gallery images here
  music/        Add your permitted audio file here
```
