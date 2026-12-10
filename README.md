# Gopal Mule - Developer Portfolio

A cinematic, "scene"-themed personal portfolio built with **React**, **Vite** and **Tailwind CSS v4**, with smooth scroll animations powered by **GSAP** and **Framer Motion**.

**Live demo:** https://gopal-portfolio-nine.vercel.app/

---

## Features

- Cinematic hero with a viewfinder-style portrait, typing role text and a running timecode
- Scroll-triggered reveal animations (GSAP ScrollTrigger)
- Hover and tap interactions (Framer Motion)
- Sections: Home, About, Skills, Projects, Education, Certificates, Contact
- Fully responsive with a mobile drawer menu
- Cursor spotlight and film-grain effects
- Respects `prefers-reduced-motion`
- Styled entirely with Tailwind CSS utility classes (no custom CSS files)

## Tech Stack

| Area | Tools |
| --- | --- |
| Framework | React 19, Vite 7 |
| Styling | Tailwind CSS v4 |
| Animation | GSAP (ScrollTrigger), Framer Motion |
| Icons | Lucide React + inline SVG brand icons |
| Fonts | Bricolage Grotesque, DM Sans, Space Mono |

## Getting Started

**Prerequisites:** Node.js 18+ and npm.

```bash
# 1. Clone the repository
git clone https://github.com/gopalmule1608/gopal-portfolio.git
cd gopal-portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server (http://localhost:5173)
npm run dev
```

### Other scripts

```bash
npm run build     # production build into dist/
npm run preview   # preview the production build locally
```

## Project Structure

```
gopal-portfolio/
├── public/
│   ├── images/            # profile photo, project images
│   ├── certification/     # certificate images
│   └── favicon.svg
├── src/
│   ├── animations/        # GSAP hero + scroll animations
│   ├── components/        # Navbar, Button, Footer, Marquee, ...
│   ├── data/              # site.js, projects.js, skills.js (edit content here)
│   ├── hooks/             # useActiveSection, useReducedMotion, useSpotlight
│   ├── lib/ui.js          # shared Tailwind class bundles
│   ├── sections/          # Hero, About, Skills, Projects, ...
│   ├── App.jsx
│   ├── index.css          # Tailwind import + design tokens (@theme)
│   └── main.jsx
├── index.html
└── vite.config.js
```

## Customizing Content

| File | What to edit |
| --- | --- |
| `src/data/site.js` | Name, links, email, About details, certificates |
| `src/data/projects.js` | Project descriptions, tech stack, screenshots, live and GitHub links |
| `src/data/skills.js` | Skill groups, logos, marquee words |
| `public/images/gopal-profile.jpg` | Hero portrait |
| `src/index.css` | Colors, fonts and animation keyframes (`@theme`) |

Certificate image paths should start from the site root, for example `/certification/gitandgithub.jpeg`.

## Animation Notes

- **GSAP** animates wrapper elements: hero intro, portrait reveal, scroll reveals (`data-reveal`, `data-stagger`) and portrait tilt.
- **Framer Motion** animates inner elements: buttons, card hovers, mobile menu and the nav pill indicator.
- **Tailwind** handles CSS animations: marquee, badge spin, blinking REC dot and cursor spotlight.

GSAP and Framer Motion never animate the same element, so they do not conflict.

## Deployment

The site is a static Vite build and deploys easily to Vercel or Netlify.

**Vercel**
1. Push the project to GitHub.
2. Import the repo at [vercel.com](https://vercel.com).
3. Keep the defaults (Framework: Vite, Build Command: `npm run build`, Output Directory: `dist`) and click **Deploy**.

Every `git push` to `main` redeploys the site automatically.

## Contact

- GitHub: [@gopalmule1608](https://github.com/gopalmule1608)
- LinkedIn: [Gopal Mule](https://linkedin.com/in/gopal-mule-ba89233b1)
- Email: gopalmule1608@gmail.com

---

Built by **Gopal Mule**, MERN Stack Developer.
