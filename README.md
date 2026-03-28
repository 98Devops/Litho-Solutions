# Litho Solutions Website 🌍⛏️

Litho Solutions is a cutting-edge web platform dedicated to modernizing mineral exploration. By leveraging high-accuracy data and dynamic visualization, we provide decision-ready data to prevent blind drilling and maximize targeting precision.

## 🚀 Technologies Used

This project is built using modern web development standards and optimized for a static, highly performant experience.

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Library:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **3D Graphics:** [Three.js](https://threejs.org/) / React Three Fiber / Drei
- **Icons:** [Lucide React](https://lucide.dev/)
- **Deployment:** [Netlify](https://www.netlify.com/) (Fully Static Export via `out` directory)

## 📦 Features

- **Interactive 3D Visualizations**: Uses React Three Fiber and Drei to render floating gold nuggets and stunning atmospheric models.
- **Smooth Animations**: High-fidelity micro-interactions and scroll animations powered by Framer Motion.
- **Performant Static Export**: Fully optimized static site generated into the `out/` folder for maximum performance and security on Netlify.
- **Responsive Layout**: Designed to look impressive across all mobile and desktop devices.
- **Mineral Categorization System**: Easy breakdown of rare, exotic, and industrial minerals.

## 🛠️ Getting Started Locally

First, clone this repository and install dependencies:

```bash
# Install dependencies
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the live result. The application will auto-reload when you modify any component.

## 🏗️ Building for Production (Static Export)

This Next.js application is explicitly configured for static site generation (SSG). 

To build the static application, run:

```bash
npm run build
```

The output will be generated inside the `out/` directory. These are purely static HTML/CSS/JS files ready to be served by any static hosting provider.

## ☁️ Deployment to Netlify

This repository is optimized for **Netlify** deployment directly from GitHub.

1. Ensure your latest changes are pushed to GitHub.
2. In Netlify, connect this repository.
3. The build settings are fully dictated by the `netlify.toml` and are configured for static deploy:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `out`
4. **No Next.js Netlify Plugin needed** since this application strictly employs `output: 'export'` inside `next.config.ts`.

## 📜 Project Structure

- `/app` - Next.js App Router setup (`layout.tsx`, `page.tsx`, `globals.css`).
- `/components` - Modular React components:
   - `/3d` - Three.js models and animations (e.g. `GoldAnimation.tsx`).
   - `/sections` - Page sections spanning Minerals, ValueProposition, etc.
   - `/ui` - Reusable UI elements (Buttons, Cards).
- `/public` - Static assets, optimized images, webp files, and 3D textures.
- `/lib` - Utility functions (e.g. `cn` for Tailwind class merging).
