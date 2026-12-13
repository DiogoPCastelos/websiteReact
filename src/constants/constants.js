// Shadow shared by every glass card (projects, experience, case study).
export const glassCardShadow = `
  0 0 0 1px rgba(255, 255, 255, 0.04),
  0 8px 32px rgba(0, 0, 0, 0.25),
  inset 0 1px 1px rgba(255, 255, 255, 0.08)
`;

export const projectsData = [
  {
    id: 1,
    name: "This Website",
    description:
      "Built with React, Vite, and Tailwind, this site was an opportunity to refine my web development skills. I focused on performance, maintainability, and user experience while leveraging various npm libraries for animations and state management.",
    link: "https://github.com/DiogoPCastelos/websiteReact",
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
    id: 2,
    name: "Discord Bot",
    description:
      "Developed and maintained Discord bots using the Discord API, JavaScript, and MongoDB. I tackled event-driven programming challenges, API limitations, and debugging through research, documentation, and community resources.",
    link: "https://github.com/DiogoPCastelos/awardsbot",
    tech: ["js.webp", "discord.webp", "git.webp", "npm.webp", "mongo.webp"],
  },
  {
    id: 3,
    name: "ATS-GoogleAPI Handler",
    description:
      "Automated data transfer between an ATS and Google Sheets for GConnection, reducing manual work and improving efficiency. The project involved API research, data standardization, and real-time tracking using the Google Sheets API.",
    link: "https://github.com/DiogoPCastelos/ATS-Integration-Google-Sheets-Handler",
    tech: ["js.webp", "google.webp", "node.webp", "git.webp", "npm.webp"],
  },
  {
    id: 4,
    name: "Assembly Examples",
    description:
      "What started as a university subject became a passion. I explored low-level optimizations, memory management, and CPU instructions, eventually helping classmates understand key Assembly concepts.",
    link: "https://github.com/DiogoPCastelos/Assembly-Examples",
    tech: ["asm.webp"],
  },
];
