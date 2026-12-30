# Aryan's Portfolio

Personal portfolio of Kummiti Naga Aryan Kumar Reddy, focused on AI/ML, generative AI, application development, and automation.

**Live portfolio:** [my-portfolio-three-woad-46.vercel.app](https://my-portfolio-three-woad-46.vercel.app/)

## Selected work

- [Multi-Document RAG Assistant](https://github.com/Aryan-44/RAG-ChatBot): document loading, embeddings, vector retrieval and context-aware chat.
- [Student Performance Prediction & Analytics](https://github.com/Aryan-44/Student-Performance-Model): classification, regression and clustering in a FastAPI application.
- [Weather AI Agent](https://github.com/Aryan-44/weather-ai-agent): scheduled forecast retrieval, generated reports and email delivery.
- [Equity Research Dashboard](https://github.com/Aryan-44/Equity-Research-Tool): source-aware questions across news and equity research URLs.

## Tech stack

React 19, Vite, Tailwind CSS, Framer Motion, Three.js and React Three Fiber. Project and skill content are maintained in `src/data/`; page sections, navigation, and artwork live in `src/components/`.

The portfolio preserves the branded entry screen and reveals the original section sequence when the visitor chooses to enter. The interactive neural-network hero is lazily loaded on compatible desktop browsers. A lightweight SVG illustration is used on small screens, with reduced-motion preferences, or when WebGL 2 is unavailable or fails. The selected projects and contact details do not depend on the 3D scene.

## Local development

Use Node.js 22.12+ (or a current Node.js LTS version supported by Vite) and npm.

```bash
npm ci
npm run dev
```

## Checks and production build

```bash
npm run lint
npm test
npm run build
npm run preview
```

Vite generates the static production site in `dist/`. The site is hosted on Vercel. The contact form uses Web3Forms; verify the service configuration before deploying a separate copy.
