# Vasisth – Travel & Financial Services

React + TypeScript + Tailwind CSS + React Router + Lucide + Framer Motion (frontend only).

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Edit content
- `src/data/site.ts`: phones, email, address, WhatsApp number, services, social links, map URL.
- `src/assets/logo.jpeg` and `public/logo.jpeg`: original logo (unchanged).
- Hero/About photos use Unsplash URLs (`Hero.tsx`, `About.tsx`); swap for your own images in `public/` if preferred.
- Contact form is a frontend demo: wire it to a backend/Formspree/EmailJS in `ContactForm.tsx`.
- If deploying to a host without SPA fallback, configure rewrites to `index.html`.
