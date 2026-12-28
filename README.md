# Personal Portfolio Website

Website URL: https://rainzhang.me/

## Purpose

As a university student actively seeking internship opportunities and professional experience, this portfolio website aims to:

- Present my technical skills and programming knowledge
- Showcase academic, personal, and internship projects I've completed
- Provide information about my educational background
- Offer an easy way for recruiters and potential employers to contact me
- Demonstrate my web development capabilities through the website itself

## The site

Two pages, each in two languages:

- `/` and `/ja` — one scrolling page:
  intro → Projects → Experience → Background → Contact. The projects lead, each with
  its picture showing.
- `/resume` and `/ja/resume` — my resume, readable in the page, with the PDF a
  download away.

It is built on a small design system of my own: one typeface and one accent, on
ivory paper or — for a reader who prefers it — the same palette on charcoal.
There are two interactions: details that open in place, and a section dock down
the left edge. My resume and cover letter use the same system, so everything a
recruiter sees from me comes from one hand.

## Technologies Used

- **Next.js**: For the application framework, routing, and production build
- **React**: For building the user interface with reusable components
- **TypeScript**: For type-safe development across the codebase
- **Tailwind CSS**: For styling and layout, with colour, type, spacing and motion bound to design tokens
- **Albert Sans**: Self-hosted through `next/font/local`, in two subsets — the latin one preloaded, latin-ext fetched only if a character needs it
- **Formspree**: For handling contact form submissions
- **Vitest and Playwright**: For unit and end-to-end tests
- **Vercel**: For website deployment

## Running it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # both languages are prerendered
npm run lint && npm run format:check && npm run typecheck && npm run test
npm run test:e2e
```

## Contact

If you're a potential employer or collaborator, please feel free to:

- Reach out through the contact form on the website
- Connect with me on [LinkedIn](https://www.linkedin.com/in/rainzhang05/)
- Email me at rainzhang.zty@gmail.com
