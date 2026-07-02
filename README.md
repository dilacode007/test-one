# Brand Pilot Agency - Social Media Growth Website

A premium, modern, responsive single-page landing website for **Brand Pilot Agency**, a professional social media boosting and marketing services agency.

Built using the latest web standards:
- **Next.js 15+** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4** (Modern utility classes & theme controls in CSS)
- **Framer Motion** (Smooth entry, hover, and popup animations)
- **Lucide React** (High-quality modern UI icon set)

---

## Features

1. **Brand Loading Screen**: Elegant neon spinner and branding load transition.
2. **Sticky Glassmorphism Navbar**: Blurred backdrop header with responsive mobile sliding menu.
3. **Hero Section**: Catchy headlines with accent text, WhatsApp & Packages redirection, and Instagram package mockup.
4. **Dynamic Packages Grid**: Automatically displays pricing tables from `public/packages/` with fullscreen Lightbox zoom.
5. **Dynamic Portfolio Gallery**: Displays recent client before/after growth campaign screenshots from `public/recent-works/` with hover effects.
6. **Dynamic Review Board**: Displays WhatsApp chat review proofs from `public/customer-reviews/` with image modals.
7. **Contact Panel**: Custom cards pointing to direct WhatsApp chat (`wa.me`) and Email dispatch.
8. **Back to Top Button**: Floating arrow scroll-to-top component that fades in and out.
9. **SEO Optimized**: Fully responsive layouts, HTML5 semantic structure, clean page titles, descriptions, metadata, and keywords tags.

---

## Directory Structure

```text
public/
  logo/
    logo.jpg              <-- Brand Pilot agency logo
  packages/
    *.jpg                 <-- Pricing table package images
  customer-reviews/
    *.jpg                 <-- WhatsApp chat review screenshots
  recent-works/
    *.jpg                 <-- Before & After case study proofs
src/
  app/
    globals.css           <-- Styling, Tailwind v4 theme options
    layout.tsx            <-- Layout config, fonts, SEO metadata
    page.tsx              <-- Landing page Server Component
  components/
    Navbar.tsx            <-- Header & responsive mobile menu
    Hero.tsx              <-- Tagline and main entrance
    About.tsx             <-- Info about Brand Pilot
    Services.tsx          <-- Grid of services (FB, IG, YT, TikTok)
    Packages.tsx          <-- List of pricing tables with modal zoom
    RecentWorks.tsx       <-- Gallery of campaigns proofs
    CustomerReviews.tsx   <-- testimonial screenshot cards
    WhyChooseUs.tsx       <-- Glowing benefits index
    Contact.tsx           <-- Direct WhatsApp & Email redirects
    Footer.tsx            <-- Copyright, navigation, and info links
    BackToTop.tsx         <-- Floating scroll top button
    LoadingScreen.tsx     <-- Intro spinner loader
    ImageLightbox.tsx     <-- Fullscreen picture slider modal
  lib/
    utils.ts              <-- File-system dynamic loader
```

---

## Local Setup

### Prerequisite
Make sure you have **Node.js** (v18.0.0 or higher) installed on your system.

### Running Dev Server
1. Clone/extract this directory.
2. Open terminal inside the project root folder.
3. Install package dependencies:
   ```bash
   npm install
   ```
4. Run the local development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser to view the website.

---

## Vercel Deployment

Deploying this website to **Vercel** is extremely simple:

1. Create a repository on [GitHub](https://github.com/) and push your code files.
2. Sign in to [Vercel](https://vercel.com/) using your GitHub account.
3. Click **"Add New"** -> **"Project"** -> **"Import"** next to your Brand Pilot repository.
4. Keep the default settings and click **"Deploy"**.
5. Once complete, you will receive a free deployment domain (e.g., `brand-pilot-agency.vercel.app`) to access your website live.
