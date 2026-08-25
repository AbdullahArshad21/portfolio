# Abdullah Arshad — Portfolio

A professional portfolio website built with Next.js, Tailwind CSS, and TypeScript. Showcasing projects and experience in Machine Learning, Artificial Intelligence, and Mobile Development.

**Live site:** [Deployed on Vercel]

## Sections

- **Hero** — introduction and highlights
- **About** — background and summary
- **Skills** — technical skill set
- **Projects** — filterable project showcase (ML/AI, mobile, data science, etc.)
- **Education**
- **GitHub** — link to GitHub profile plus live GitHub stats card
- **Contact** — email and LinkedIn

## Tech stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **UI**: React 19, Radix UI primitives, shadcn/ui-style components
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Theming**: next-themes (dark/light mode)
- **Analytics**: Vercel Analytics
- **Animations**: Custom scroll-triggered CSS/Tailwind animations
- **Deployment**: Vercel

## Project structure

```
portfolio/
├── app/
│   ├── page.tsx        # Main page, composes all sections
│   ├── layout.tsx        # Root layout, metadata, fonts
│   ├── globals.css
│   ├── sitemap.ts        # Dynamic sitemap
│   └── robots.ts        # robots.txt config
├── components/
│   ├── hero-section.tsx
│   ├── about-section.tsx
│   ├── skills-section.tsx
│   ├── projects-section.tsx
│   ├── education-section.tsx
│   ├── github-section.tsx
│   ├── contact-section.tsx
│   ├── header.tsx / footer.tsx
│   ├── theme-provider.tsx / theme-toggle.tsx
│   ├── animated-section.tsx    # Scroll-in animation wrapper
│   └── ui/                     # shadcn/ui-style component library
├── hooks/
│   ├── use-scroll-animation.ts
│   ├── use-mobile.ts
│   └── use-toast.ts
├── lib/
│   ├── projects.ts       # Project data (titles, descriptions, images, links)
│   └── utils.ts
└── public/          # Project images, resume PDF, icons
```

## Getting started

### Prerequisites

- Node.js 18+
- npm (or pnpm — a `pnpm-lock.yaml` is also present)

### Installation

```bash
git clone https://github.com/AbdullahArshad21/portfolio.git
cd portfolio
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

### Build

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

## Customization

- **Projects**: edit `lib/projects.ts` to add, remove, or update showcased projects (title, description, image, tags, links).
- **Resume**: replace `public/Abdullah_Arshad_CV.pdf.pdf` with your own CV.
- **Content**: each section lives in its own component under `components/` for easy editing.

## Features

- Fully responsive design
- Dark/light mode toggle
- Interactive UI components with scroll animations
- SEO optimized with dynamic sitemap and robots config
- Dynamic project filtering.
- Live GitHub stats card.

## Contact

- **Email**: abdullaharshadd5432@gmail.com
- **LinkedIn**: [Abdullah Arshad](https://www.linkedin.com/in/abdullah-arshad-464178377)
- **GitHub**: [AbdullahArshad21](https://github.com/AbdullahArshad21)
