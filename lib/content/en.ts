import type { Copy } from '@/lib/types';

/**
 * All English copy and content. Facts come from the repositories; wording is
 * the design system's voice.
 */
export const en: Copy = {
  locale: 'en',
  meta: {
    title: 'Rain Zhang — Full-Stack Developer, Vancouver',
    description:
      'Fourth-year computer science student at Simon Fraser University. I build and maintain web applications and developer tools, mostly in Python, TypeScript, and Rust.',
    ogAlt:
      'Rain Zhang, Full-Stack Developer in Vancouver, BC, above two projects, the WebAuthn Developer Platform and the FIDO2 Software Authenticator.',
  },
  nav: [
    {
      id: 'work',
      label: 'Projects',
      href: '#work',
    },
    {
      id: 'experience',
      label: 'Experience',
      href: '#experience',
    },
    {
      id: 'contact',
      label: 'Contact',
      href: '#contact',
    },
    {
      id: 'resume',
      label: 'Resume',
      href: '/resume',
    },
  ],
  intro: {
    eyebrow: 'Full-Stack Developer · Simon Fraser University · Vancouver, BC, Canada',
    heading: 'Hello, I’m Rain Zhang.',
    body: 'I’m a fourth-year computer science student at SFU. Over the past year I’ve built and maintained software for a security-key company and a property management company. I work mostly in Python, TypeScript, and Rust.',
    resume: 'Resume',
    copyEmail: 'Copy email',
    github: 'GitHub',
    linkedin: 'LinkedIn',
  },
  sections: {
    intro: 'Introduction',
    experience: 'Experience',
    work: 'Projects',
    background: 'Background',
    contact: 'Contact',
  },
  labels: {
    technologies: 'Technologies',
    relatedWork: 'Related work',
    stack: 'Stack',
    status: 'Status',
    maintained: 'Actively maintained',
    expand: 'Show details',
    collapse: 'Hide details',
    skipToContent: 'Skip to content',
    sectionNav: 'On this page',
    theme: { group: 'Theme', system: 'System', light: 'Light', dark: 'Dark' },
    navigation: {
      primary: 'Primary',
      menu: 'Menu',
      closeMenu: 'Close menu',
      footer: 'Footer',
      language: 'Language',
    },
  },
  experiences: [
    {
      id: 'exp-mnt',
      dates: 'Aug – Nov 2026',
      role: 'Software and IT Systems Specialist',
      org: 'MNT Realty',
      orgLine: 'MNT Realty · Vancouver, BC, Canada',
      mark: {
        src: '/logos/mnt-realty.svg',
        width: 28,
        height: 28,
        scale: 1.45,
      },
      summary:
        'I was responsible for software and IT at a property and strata management company. I worked with staff to understand what the office needed, then built internal systems that connect to the company’s Microsoft 365 accounts and data.',
      groups: [
        {
          label: 'Work',
          items: [
            'Planned and rebuilt the MNT Realty platform as one application with a public website, an owner portal for residents, and an admin console for staff.',
            'Designed and built MNT Control Center, an internal platform in Next.js, Node.js, and PostgreSQL that brings the office’s separate tools into one place.',
            'Set up organization sign-in and role-based access with Microsoft Entra ID, the Graph API, and OAuth 2.0.',
            'Automated recurring office tasks, such as sorting incoming email, looking up owner information, and answering staff questions from company documents.',
          ],
        },
        {
          label: 'Operations',
          items: [
            'Managed hosting, deployment, domains, DNS, and releases on Vercel and GitHub Actions.',
            'Wrote tests and documentation so that someone else could take over the systems.',
          ],
        },
      ],
      tech: [
        'Python',
        'TypeScript',
        'Next.js',
        'React',
        'Node.js',
        'Tailwind CSS',
        'PostgreSQL',
        'Microsoft 365',
        'Microsoft Entra ID',
        'Microsoft Graph API',
        'OAuth 2.0',
        'Docker',
        'Vercel',
        'GitHub Actions',
      ],
      related: ['work-mnt-platform'],
    },
    {
      id: 'exp-feitian',
      dates: 'Sep – Dec 2025',
      role: 'Full-Stack Engineer Intern',
      org: 'FEITIAN Technologies',
      orgLine: 'FEITIAN Technologies · International Department · Beijing, China',
      mark: {
        src: '/logos/feitian.png',
        width: 294,
        height: 72,
      },
      summary:
        'I planned, built, and ran three systems for FEITIAN’s post-quantum FIDO2 work. They are a public WebAuthn developer platform, a software security key in Rust, and a demo site for customers.',
      groups: [
        {
          label: 'Work',
          items: [
            'Built a WebAuthn/FIDO2 developer platform, because the third-party tools the team used could not show post-quantum credentials. Developers can register, sign in, inspect, and debug credentials in one place.',
            'Wrote a CTAP2.1 authenticator in Rust that Linux presents as a virtual USB security key, so that browsers and libfido2 could test ML-DSA credentials before the hardware was ready.',
            'Built a demo site where customers can try passwordless sign-in and security keys on their own.',
            'Worked with FEITIAN’s hardware and security engineers so that the tools matched the real devices.',
          ],
        },
        {
          label: 'Operations',
          items: [
            'Deployed with Docker on Linux servers and Google Cloud Run. GitHub Actions runs the tests, the builds, and a daily update of the FIDO metadata.',
            'The internship ended in December 2025, and I still maintain the developer platform and the software authenticator.',
          ],
        },
      ],
      tech: [
        'Python',
        'Flask',
        'JavaScript',
        'HTML',
        'Rust',
        'TypeScript',
        'React',
        'Tailwind CSS',
        'Docker',
        'Google Cloud',
        'GitHub Actions',
        'WebAuthn / FIDO2',
        'CTAP2.1',
        'ML-DSA',
        'liboqs',
      ],
      related: ['work-authenticator', 'work-webauthn', 'work-demo'],
    },
  ],
  projects: [
    {
      id: 'work-mnt-platform',
      dates: 'Aug – Nov 2026',
      title: 'MNT Realty Platform',
      summary:
        'A public website, an owner portal for residents, and an admin console for staff, built as one Next.js application for a property management company.',
      primary: ['Next.js', 'TypeScript', 'React'],
      sections: [
        {
          label: 'What it is',
          text: 'A website and online services built for MNT Realty. The public website is for prospective clients. The owner portal lets residents of the stratas MNT manages sign in to read notices, book amenities, and download documents. The admin console lets staff manage all of it.',
        },
        {
          label: 'How it works',
          text: 'The three sites come from one build, each on its own subdomain. A proxy sends each subdomain to its own pages, and each site has its own layout and session cookie. Public pages are prerendered, and the console and the portal are rendered on each request. All reads and writes go through one data store interface, so a change made in the console shows up in the portal right away, and the store can be switched to PostgreSQL without changing any screens.',
        },
        {
          label: 'Technical challenges',
          text: 'Access rules are defined once, in a table that the navigation, the page guards, and the file route all read. A section outside a user’s role responds as if it does not exist, so the portal does not reveal what other roles can see. The data of each strata is kept separate. Company information, document fees, and amenity booking slots are versioned data that an administrator can edit under Settings, and any saved version can be restored.',
        },
      ],
      image: {
        src: '/projects/mnt-platform.webp',
        alt: 'The home page of the public website, with the headline Your Properties, Our Passion over a photo of the Vancouver skyline',
      },
      stack: [
        'Next.js',
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Node.js',
        'PostgreSQL',
        'Vitest',
        'Vercel',
        'GitHub Actions',
      ],
      status: 'The source code belongs to MNT Realty and is not public.',
      links: [],
    },
    {
      id: 'work-webauthn',
      dates: 'Sep 2025 – Present',
      title: 'WebAuthn Developer Platform',
      maintained: true,
      summary:
        'A public tool for testing FIDO2/WebAuthn flows, including post-quantum ML-DSA credentials.',
      primary: ['Python', 'Flask', 'JavaScript'],
      sections: [
        {
          label: 'What it is',
          text: 'A Flask web application for developers who work with FIDO2. The third-party tools the team used could not show post-quantum credentials, so I built this one. Developers can register and sign in with real or virtual authenticators, edit the raw WebAuthn request as JSON, decode the response, and look up any authenticator in the FIDO Alliance metadata service. I started it during my internship at FEITIAN and still maintain it.',
        },
        {
          label: 'How it works',
          text: 'It has four tabs: simple sign-in, an advanced mode with an editable request, a codec for attestation objects and CBOR/CTAP structures, and a metadata explorer that checks root certificates. The server uses a modified copy of Yubico’s python-fido2 library, with ML-DSA-44, -65, and -87 added through liboqs. Each visitor gets a separate session store, which is deleted after 14 days without use.',
        },
        {
          label: 'Technical challenges',
          text: 'python-fido2 had no post-quantum support, so I added the COSE identifiers, key handling, and attestation checks for ML-DSA while keeping the classical algorithms working. Including liboqs in the container image made Cloud Run slow to start, so I delayed its setup until it is needed and set gunicorn to run a single worker. The FIDO metadata goes out of date, so a daily GitHub Action re-verifies the snapshot and commits it.',
        },
      ],
      image: {
        src: '/projects/webauthn-platform.webp',
        alt: 'The Advanced Authentication tab of the WebAuthn developer platform, with the first of its registration settings',
        scale: 1.765,
      },
      stack: [
        'Python',
        'Flask',
        'JavaScript',
        'Docker',
        'Google Cloud',
        'GitHub Actions',
        'python-fido2',
        'liboqs',
        'Jinja',
        'pytest',
        'Vitest',
      ],
      status:
        'Live at webauthndev.com and maintained in FEITIAN’s GitHub organization. CI runs about 120 server test files, plus front-end and post-quantum tests.',
      links: [
        {
          label: 'webauthndev.com',
          href: 'https://webauthndev.com',
        },
        {
          label: 'Repository',
          href: 'https://github.com/feitiantech/postquantum-webauthn-platform',
        },
      ],
    },
    {
      id: 'work-authenticator',
      dates: 'Oct 2025 – Present',
      title: 'FIDO2 Software Authenticator',
      maintained: true,
      summary:
        'A CTAP2.1 security key that runs in software. Linux presents it as a USB device, so browsers can test post-quantum credentials without real hardware.',
      primary: ['Rust', 'Linux'],
      sections: [
        {
          label: 'What it is',
          text: 'A FIDO2 security key in software, written in Rust. FEITIAN’s engineers and partners needed to build and test software that uses ML-DSA credentials before the hardware was ready. It started in my own repository and has since moved to FEITIAN’s GitHub organization, where I still maintain it.',
        },
        {
          label: 'How it works',
          text: 'The core implements CTAP2.1 (credential management, PIN/UV protocols 1 and 2, and reset) on the Trussed framework with littlefs2 storage. A runner creates a virtual USB HID device through Linux uhid and uses the CTAPHID protocol, so Chrome, Firefox, and libfido2 treat it as an ordinary security key. It supports ES256 and ML-DSA-44, -65, and -87, and comes with a small command-line tool that can run in the background.',
        },
        {
          label: 'Technical challenges',
          text: 'Browsers only accept devices that follow the protocol closely, so the HID transport and the CTAP state machine had to be exact before Chrome or Firefox would use the key. CTAP and COSE structures were designed for classical keys, and post-quantum keys do not fit them easily. The first version called liboqs through a C FFI. It later moved to the fips204 crate, which is written in Rust, and secret keys are zeroized when they are dropped.',
        },
      ],
      diagram: [
        { part: 'Chrome, Firefox, and libfido2', note: 'see an ordinary security key' },
        { part: 'A virtual USB device', note: 'Linux uhid and CTAPHID' },
        { part: 'The authenticator', note: 'CTAP2.1 and ML-DSA, in Rust' },
      ],
      stack: ['Rust', 'Linux UHID', 'Trussed', 'littlefs2', 'CTAP2.1', 'fips204', 'liboqs', 'clap'],
      status:
        'Works on Linux and is used alongside the developer platform. It is still in active development, and CI runs rustfmt, clippy, and the test suite.',
      links: [
        {
          label: 'Repository',
          href: 'https://github.com/feitiantech/fidosoftwareauthenticator',
        },
      ],
    },
    {
      id: 'work-demo',
      dates: 'Nov – Dec 2025',
      title: 'Authentication Demo Platform',
      summary:
        'A demo site where FEITIAN’s customers can try passwordless and post-quantum sign-in.',
      primary: ['React', 'Python'],
      sections: [
        {
          label: 'What it is',
          text: 'A demo for FEITIAN’s customers and sales team. The developer platform is for engineers, and this site is for people who are considering FEITIAN’s products. Visitors can register a security key, sign in, and see a post-quantum credential work without reading a specification.',
        },
        {
          label: 'How it works',
          text: 'A React front end on the same authentication service and ML-DSA support as the developer platform. It guides visitors through each step instead of showing raw requests and responses.',
        },
      ],
      image: {
        src: '/projects/security-demo.webp',
        alt: 'The Info page of the authentication demo platform, with sections for a password and for security keys',
      },
      stack: ['React', 'JavaScript', 'Python', 'Flask', 'WebAuthn / FIDO2', 'ML-DSA', 'liboqs'],
      status: 'Live at demo.ftsafe.com. The source code belongs to FEITIAN and is not public.',
      links: [
        {
          label: 'demo.ftsafe.com',
          href: 'https://demo.ftsafe.com',
        },
      ],
    },
    {
      id: 'work-site',
      dates: 'Feb 2025 – Present',
      title: 'Personal Portfolio Website',
      summary:
        'This website, in English and Japanese. It shares a small design system with my resume and cover letter.',
      primary: ['Next.js', 'TypeScript'],
      sections: [
        {
          label: 'What it is',
          text: 'A home page and a resume page, both in English and Japanese. The design system is small, with one typeface, one accent colour, and a light and a dark theme. My resume and cover letter use the same design.',
        },
        {
          label: 'How it works',
          text: 'The Next.js App Router prerenders both languages at build time from one typed content model, so the two home pages have the same structure and only the text differs. Tailwind reads the design system’s tokens instead of raw values, and Albert Sans is self-hosted through next/font. A first-time visitor from Japan sees the Japanese version, and after that the site remembers the language each reader last used.',
        },
        {
          label: 'Features',
          text: 'Projects come first, each with its picture, and details open in place. There is a language switch, a theme switch (System, Light, and Dark), and a contact form that sends through Formspree. The pages load and their links work without JavaScript, and every animation follows the reader’s reduced-motion setting.',
        },
      ],
      image: {
        src: '/projects/portfolio.webp',
        alt: 'The home page of rainzhang.me, with the headline Hello, I’m Rain Zhang and the start of the projects',
      },
      stack: [
        'Next.js',
        'TypeScript',
        'React',
        'Tailwind CSS',
        'Playwright',
        'Vitest',
        'Vercel',
        'GitHub Actions',
      ],
      status:
        'Live at rainzhang.me. CI runs Vitest unit tests and Playwright end-to-end tests in Chromium, Firefox, and WebKit, plus an emulated iPhone.',
      links: [
        {
          label: 'rainzhang.me',
          href: 'https://rainzhang.me',
        },
        {
          label: 'Repository',
          href: 'https://github.com/rainzhang05/rainzhang05.github.io',
        },
      ],
    },
    {
      id: 'work-travel',
      dates: 'Jan – Apr 2025',
      title: 'Travel Advisor',
      summary:
        'A trip planner built with three classmates for a course. It suggests a destination from the traveller’s passport and visas, then fills in hotels, restaurants, and an itinerary.',
      primary: ['React', 'Tailwind CSS'],
      sections: [
        {
          label: 'What it is',
          text: 'A group project for CMPT 276. Users answer a short questionnaire or choose a place, pick their dates, and get hotels, restaurants, attractions, and a day-by-day plan. A chat assistant answers follow-up questions.',
        },
        {
          label: 'My part',
          text: 'I built the React and Tailwind front end, the passport and visa questionnaire that asks OpenAI for a destination, the date steps and their validation, and the chat widget. A teammate wrote the Express service that connects to the Tripadvisor API.',
        },
        {
          label: 'Looking back',
          text: 'The app calls the OpenAI API directly from the browser. If I built it again, I would move that call to the backend.',
        },
      ],
      image: {
        src: '/projects/travel-advisor.webp',
        alt: 'The Travel Advisor start page, with a short description and a Start Your Journey button',
      },
      stack: [
        'React',
        'JavaScript',
        'Tailwind CSS',
        'Vite',
        'OpenAI API',
        'Tripadvisor API',
        'Cypress',
        'Vercel',
      ],
      status: 'Finished in April 2025 and still live.',
      links: [
        {
          label: 'travel-advisor-project.vercel.app',
          href: 'https://travel-advisor-project.vercel.app',
        },
        {
          label: 'Repository',
          href: 'https://github.com/f4ncy1zach/travel-advisor',
        },
      ],
    },
  ],
  education: {
    dates: 'Sep 2023 – Dec 2027',
    school: 'Simon Fraser University',
    mark: {
      src: '/logos/sfu.png',
      width: 144,
      height: 72,
    },
    meta: 'BSc, Computer Science · Vancouver, BC, Canada · Expected to graduate in December 2027',
    detail: 'CGPA 3.44 / 4.33. Dean’s Honour Roll in Fall 2024 and Summer 2025.',
  },
  skills: [
    {
      label: 'Languages',
      items: ['Python', 'TypeScript', 'JavaScript', 'Rust', 'C', 'C++', 'Java'],
    },
    {
      label: 'Web',
      items: ['React', 'Next.js', 'Node.js', 'Flask', 'Tailwind CSS', 'HTML', 'CSS', 'PostgreSQL'],
    },
    {
      label: 'Infrastructure and tools',
      items: [
        'Docker',
        'Google Cloud',
        'Vercel',
        'GitHub Actions',
        'Git',
        'GitHub',
        'Linux',
        'WebAuthn / FIDO2',
        'Microsoft 365',
        'Microsoft Entra ID',
      ],
    },
  ],
  contact: {
    lead: 'If you’re hiring or would like to talk about my work, I’d be glad to hear from you.',
    copy: 'Copy',
    copied: 'Email copied',
    channels: {
      email: 'Email',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      form: 'Form',
    },
    form: {
      name: 'Name',
      email: 'Email',
      message: 'Message',
      submit: 'Send message',
      sending: 'Sending',
      sentTitle: 'Message sent.',
      sentBody: 'Thank you. I’ll reply as soon as I can.',
      another: 'Send another',
      required: 'Required',
      invalidEmail: 'That doesn’t look like an email address.',
      failed: 'Your message wasn’t sent. Try again, or email me directly.',
    },
  },
  footer: {
    tagline: 'Full-stack developer and computer science student in Vancouver.',
    navigate: 'Navigate',
    elsewhere: 'Elsewhere',
    backToTop: 'Back to top',
    credit: 'Designed and built by Rain Zhang',
    links: [
      {
        id: 'github',
        label: 'GitHub',
        href: 'https://github.com/rainzhang05',
        external: true,
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/rainzhang05',
        external: true,
      },
      {
        id: 'resume',
        label: 'Resume',
        href: '/resume',
      },
    ],
  },
};
