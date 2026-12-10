# Shivam Dale — Developer Portfolio

Developer portfolio website for **Shivam Dale** (*Software Engineer | Ruby on Rails Developer*), built with React, TypeScript, Vite, and Tailwind CSS.

---

## Project Structure

```text
Portfolio-website/
├── .github/workflows/deploy.yml  # GitHub Pages build & deployment workflow
├── index.html                    # Entry HTML with Google Fonts & theme bootstrap
├── package.json                  # Scripts & frontend dependencies
├── vite.config.ts                # Vite + Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
├── public/
│   ├── favicon.svg               # Custom monogram SVG icon
│   ├── README.md                 # Instructions for replacing the resume PDF
│   └── Shivam_Dale_Resume.pdf    # Resume PDF served at /Shivam_Dale_Resume.pdf
└── src/
    ├── main.tsx                  # React entry point
    ├── App.tsx                   # Main layout, theme toggle & active-nav observer
    ├── index.css                 # Tailwind v4 styles, grid backdrop & subtle reveal CSS
    ├── data/
    │   └── portfolioData.ts      # Structured profile, summary, skills, experience & education
    └── components/
        ├── Navbar.tsx            # Sticky header, active section tracking, LinkedIn & Resume CTAs
        ├── Hero.tsx              # Hero section, metrics & Ruby engineer profile card
        ├── About.tsx             # Professional summary, Engineering Impact & focus pillars
        ├── Skills.tsx            # Grouped Technical Skills cards
        ├── Experience.tsx        # Reverse-chronological career timeline
        ├── Education.tsx         # MCA & BCA degrees
        ├── ResumeSection.tsx     # Dedicated Resume download & PDF preview band
        ├── Contact.tsx           # Direct email/phone contact cards & LinkedIn CTA
        ├── Footer.tsx            # Clean portfolio footer
        ├── Reveal.tsx            # IntersectionObserver scroll-reveal wrapper
        └── Icons.tsx             # LinkedIn brand SVG icon
```

---

## Prerequisites

- **Node.js 20+** (or Node.js 24 LTS)
- **npm 9+**

---

## Local Development

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

Open http://localhost:5173/ in your browser.

### 3. Replace the Resume PDF (Optional)

Overwrite `public/Shivam_Dale_Resume.pdf` with your updated resume file using the exact same filename (`Shivam_Dale_Resume.pdf`).

---

## Type-Check & Production Build

```bash
npm run lint
npm run build
npm run preview
```

---

## GitHub Pages Deployment

The workflow in `.github/workflows/deploy.yml` builds `./dist` using `actions/configure-pages` and deploys it via GitHub Actions. Make sure **Settings → Pages → Build and deployment → Source** in your GitHub repository is set to **GitHub Actions**.
