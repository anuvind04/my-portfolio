# Anuvind P. — 3D Developer Portfolio

A responsive personal portfolio built with React, Vite, React Three Fiber, Three.js and Framer Motion.

## Run locally

1. Install Node.js (LTS).
2. Extract this project.
3. Open a terminal in the project folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL shown in the terminal (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`.

## Deploy to Vercel

1. Push this project folder to a new GitHub repository.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the GitHub repository.
4. Framework preset: **Vite**.
5. Build command: `npm run build`.
6. Output directory: `dist`.
7. Deploy.

## Resume file

Place your latest resume PDF at `public/Anuvind_Resume.pdf`. The hero section's Download Resume button points to that filename.

## Personal details and links

All resume-based content and links are in `src/App.jsx`, near the top of the file. Update them there when your resume changes.

## Notes

- The 3D hero uses a procedural Three.js object, so no external 3D model file is required.
- The contact CTA opens the visitor's email app using a `mailto:` link; no backend form service is configured.
- Project links and descriptions are based on the supplied resume content.
- The site uses Google Fonts, which require an internet connection.
