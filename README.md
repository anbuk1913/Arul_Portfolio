# Arul Emmanuvel — Portfolio (React + Vite, glassmorphism)

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Edit content
Everything (name, about, skills, experience, projects, contact links) is in `src/data/portfolio.js`.
Replace the `email`, `linkedin` and `github` placeholders there.

## Add project photos / videos
1. Put files in `public/projects/<project-id>/`
2. Add them to that project's `media` array (and optionally `cover`) in `src/data/portfolio.js`:
   `{ type: 'image' | 'video', src: '/projects/<project-id>/file.mp4', caption: '...' }`

## Deploy
Vercel / Netlify: build command `npm run build`, output directory `dist`.
