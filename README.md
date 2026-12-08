# JAY.UNCUTS — Portfolio Website

Independent Creative Studio × Editorial Film Portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **GSAP (ScrollTrigger)**, **Framer Motion**, and **Lucide React**.

---

## 1. Local Development

```bash
npm install
npm run dev
```

Production build & type check:

```bash
npm run typecheck
npm run build
```

---

## 2. Configurable Typography (`src/styles/fonts.css`)

All font files live in `public/fonts/` and are mapped in [`src/styles/fonts.css`](./src/styles/fonts.css):

- **Display (`font-display`)**: Malinton (`MalintonTrialVersion-SemiBold.otf`, `MalintonTrialVersion-Regular.otf`)
- **Editorial (`font-editorial`)**: Apple Garamond (`AppleGaramond-LightItalic.ttf` and full family)
- **UI & Body (`font-sans`)**: Inter (`Inter-Regular.otf`, `Inter-Medium.otf`, `Inter-SemiBold.otf`, `Inter-Bold.otf`)

To swap in commercial `.woff2` font files, drop them into `public/fonts/` and update the `url(...)` paths in `src/styles/fonts.css`.

---

## 3. Centralized Portfolio & Showreel Content

- **Portfolio Projects**: Edit [`src/data/portfolio.ts`](./src/data/portfolio.ts) to replace placeholder titles, descriptions, aspect ratios, thumbnails, hover preview MP4s, and modal video URLs (`mp4Url` or Vimeo/YouTube `embedUrl`).
- **Site & Showreel Settings**: Edit [`src/config/siteConfig.ts`](./src/config/siteConfig.ts) to update:
  - `showreel.mp4Url` (drop your showreel MP4 at `public/assets/showreel-placeholder.mp4` or point to a CDN URL)
  - `heroMedia.mp4Url` (optional looping hero background video at `public/assets/hero-loop.mp4`)
  - Email address, availability status, and social links.

---

## 4. Contact Form Backend / Email Integration

The contact form (`src/components/Contact.tsx`) **never fakes submissions**. It supports any JSON POST endpoint via the `VITE_CONTACT_ENDPOINT` environment variable:

### Option A — Formspree (Fastest Static Deployment)
1. Create a form at [formspree.io](https://formspree.io/).
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Set:
   ```env
   VITE_CONTACT_ENDPOINT=https://formspree.io/f/your_form_id
   ```

### Option B — Custom API / Serverless Function (Resend, Postmark, Nodemailer)
Deploy a POST endpoint (e.g., Vercel Function / Cloudflare Worker) accepting JSON:
```json
{
  "name": "string",
  "email": "string",
  "projectType": "string",
  "budget": "string",
  "message": "string",
  "source": "JAY.UNCUTS Portfolio"
}
```
Return HTTP `200 OK` on success or `4xx/5xx` JSON `{ "error": "..." }` on failure, and set `VITE_CONTACT_ENDPOINT` to that route.

### Fallback Behavior
When `VITE_CONTACT_ENDPOINT` is empty, the form validates every field client-side, displays an explicit notice that the backend endpoint is unconfigured, and generates a pre-filled `mailto:` brief button so visitors can still send inquiries immediately.
# Portfolio
# Portfolio
