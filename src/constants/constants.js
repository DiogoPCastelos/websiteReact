// Shadow shared by every glass card (projects, experience, case study).
export const glassCardShadow = `
  0 0 0 1px rgba(255, 255, 255, 0.04),
  0 8px 32px rgba(0, 0, 0, 0.25),
  inset 0 1px 1px rgba(255, 255, 255, 0.08)
`;

// Public key of the forms' robot check. Without it the forms skip the check.
export const recaptchaSiteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

// Professional and leadership experience, in display order.
export const experienceData = [
  {
    id: "aptoide",
    org: "Aptoide",
    role: "Infrastructure & Security Intern",
    meta: "Lisbon · Jul–Sep 2025",
    points: [
      "Rebuilt the OBB and image mirrors: 8 → 4 servers with Jenkins jobs and Ansible roles",
      "Live-migrated traffic with zero downtime, keeping tolerance to one mirror failure per type",
      "Cut monthly cost by 71%",
      "Moved the fleet to Rocky Linux 9 and hardened it, clearing 16 critical EOL warnings",
      "Wrote Decommission and Apply Security Rules Ansible roles; delivered ahead of the 10-week plan",
    ],
    tags: ["Rocky Linux 9", "Debian", "Ansible", "Jenkins", "NGINX", "Bash"],
  },
  {
    id: "gconnection",
    org: "GConnection (startup)",
    role: "Integrations Architect",
    meta: "Remote · Feb 2024 – Jan 2025",
    points: [
      "Built a service syncing Google Sheets data to Greenhouse through both APIs",
      "Deployed and ran it on a private Linux VPS with Bash automation and connection monitoring",
    ],
  },
  {
    id: "in-nova",
    org: "In-Nova (Junior Enterprise of NOVA FCT)",
    role: "Leadership",
    points: [
      "President of the General Assembly (2026 – now)",
      "VP Internal Affairs for an 80+ member organisation (2025 – 26)",
      "Consultant, Projects (Apr 2024 – Jun 2025)",
    ],
  },
  {
    id: "jee",
    org: "Junior Enterprises Europe",
    role: "Project Manager, JEE Autumn Conference 2025",
    meta: "300+ participants · 10+ countries",
  },
];

// tags: names shown on the card. tech: icons scattered behind the text.
export const projectsData = [
  // TODO(diogo): enable once the DevSecOps platform project is public.
  // {
  //   id: 7,
  //   name: "DevSecOps Platform",
  //   description:
  //     "Terraform, AWS and Kubernetes, with security scanning in CI and a Go CLI.",
  //   link: null,
  //   tags: ["Terraform", "AWS", "Kubernetes", "Go"],
  //   tech: [],
  // },
  {
    id: 1,
    name: "Petri Net Engine",
    description:
      "OCaml, team of 2. Modelled Petri nets as immutable data types and implemented their semantics: transition enabling under arc weights and place capacities, firing, and validating event sequences. Applied to an automated coffee machine. Purely functional: no mutable state or loops.",
    // TODO(diogo): does the course allow publishing this code? If so, add the repo URL.
    link: null,
    tags: ["OCaml"],
    tech: ["ocaml.webp"],
  },
  {
    id: 2,
    name: "Bull's Eye",
    description:
      "OCaml, individual. Enumerated every valid darts checkout for a target score using inductive, purely functional recursion over sum types.",
    // TODO(diogo): does the course allow publishing this code? If so, add the repo URL.
    link: null,
    tags: ["OCaml"],
    tech: ["ocaml.webp"],
  },
  {
    id: 3,
    name: "Assembly Examples",
    description:
      "What started as a university subject became a passion. I explored low-level optimizations, memory management, and CPU instructions, eventually helping classmates understand key Assembly concepts.",
    link: "https://github.com/DiogoPCastelos/Assembly-Examples",
    tags: ["Assembly"],
    tech: ["asm.webp"],
  },
  {
    id: 4,
    name: "ATS-GoogleAPI Handler",
    description:
      "Automated data transfer between an ATS and Google Sheets for GConnection, reducing manual work and improving efficiency. The project involved API research, data standardization, and real-time tracking using the Google Sheets API.",
    link: "https://github.com/DiogoPCastelos/ATS-Integration-Google-Sheets-Handler",
    tags: ["JavaScript", "Node.js", "Google Sheets API"],
    tech: ["js.webp", "google.webp", "node.webp", "git.webp", "npm.webp"],
  },
  {
    id: 5,
    name: "This Website",
    description:
      "Built with React, Vite, and Tailwind, this site was an opportunity to refine my web development skills. I focused on performance, maintainability, and user experience while leveraging various npm libraries for animations and state management.",
    link: "https://github.com/DiogoPCastelos/websiteReact",
    tags: ["React", "JavaScript", "Tailwind", "Vite"],
    tech: [
      "react.webp",
      "js.webp",
      "tailwind.webp",
      "html.webp",
      "css.webp",
      "bash.webp",
      "git.webp",
      "node.webp",
      "npm.webp",
    ],
  },
  {
    id: 6,
    name: "Discord Bot",
    description:
      "Developed and maintained Discord bots using the Discord API, JavaScript, and MongoDB. I tackled event-driven programming challenges, API limitations, and debugging through research, documentation, and community resources.",
    link: "https://github.com/DiogoPCastelos/awardsbot",
    tags: ["JavaScript", "Discord API", "MongoDB"],
    tech: ["js.webp", "discord.webp", "git.webp", "npm.webp", "mongo.webp"],
  },
];
