import { motion } from "framer-motion";

// To add later: Terraform, AWS, Kubernetes, Go, GitHub Actions, Prometheus,
// Grafana.
const techGroups = [
  {
    name: "Infrastructure",
    technologies: [
      { src: "linux.webp", alt: "Linux", link: "https://www.linux.org" },
      { src: "rocky.webp", alt: "Rocky Linux", link: "https://rockylinux.org" },
      { src: "debian.webp", alt: "Debian", link: "https://www.debian.org" },
      { src: "ansible.webp", alt: "Ansible", link: "https://docs.ansible.com" },
      { src: "jenkins.webp", alt: "Jenkins", link: "https://www.jenkins.io" },
      { src: "docker.webp", alt: "Docker", link: "https://docker.com" },
      { src: "nginx.webp", alt: "NGINX", link: "https://nginx.org" },
      {
        src: "bash.webp",
        alt: "Bash",
        link: "https://www.gnu.org/software/bash/",
      },
      { src: "git.webp", alt: "Git", link: "https://git-scm.com" },
    ],
  },
  {
    name: "Languages",
    technologies: [
      { src: "ocaml.webp", alt: "OCaml", link: "https://ocaml.org" },
      { src: "java.webp", alt: "Java", link: "https://www.java.com/en/" },
      { src: "c.webp", alt: "C", link: "https://www.c-language.org" },
      {
        src: "asm.webp",
        alt: "Assembly",
        link: "https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html",
      },
      {
        src: "js.webp",
        alt: "JavaScript",
        link: "https://ecma-international.org/publications-and-standards/standards/ecma-262/",
      },
      { src: "py.webp", alt: "Python", link: "https://www.python.org/" },
      { src: "kotlin.webp", alt: "Kotlin", link: "https://kotlinlang.org" },
      { src: "lua.webp", alt: "Lua", link: "https://www.lua.org" },
    ],
  },
  {
    name: "Web & data",
    technologies: [
      { src: "react.webp", alt: "React", link: "https://react.dev/" },
      { src: "node.webp", alt: "Node.js", link: "https://nodejs.org/en" },
      {
        src: "spring.webp",
        alt: "Spring Boot",
        link: "https://spring.io/projects/spring-boot",
      },
      {
        src: "django.webp",
        alt: "Django",
        link: "https://www.djangoproject.com",
      },
      {
        src: "post.webp",
        alt: "PostgreSQL",
        link: "https://www.postgresql.org/",
      },
      { src: "mongo.webp", alt: "MongoDB", link: "https://www.mongodb.com" },
      {
        src: "firebase.webp",
        alt: "Firebase",
        link: "https://firebase.google.com/",
      },
      {
        src: "tailwind.webp",
        alt: "Tailwind CSS",
        link: "https://tailwindcss.com/",
      },
      { src: "vite.webp", alt: "Vite", link: "https://vitejs.dev/" },
      { src: "html.webp", alt: "HTML", link: "https://html.spec.whatwg.org" },
      { src: "css.webp", alt: "CSS", link: "https://www.w3.org/TR/css/#css" },
    ],
  },
  {
    name: "Tools",
    technologies: [
      { src: "figma.webp", alt: "Figma", link: "https://www.figma.com" },
      {
        src: "jira.webp",
        alt: "Jira",
        link: "https://www.atlassian.com/software/jira",
      },
      { src: "npm.webp", alt: "npm", link: "https://www.npmjs.com" },
      {
        src: "google.webp",
        alt: "Google APIs",
        link: "https://console.cloud.google.com",
      },
      { src: "discord.webp", alt: "Discord", link: "https://discord.com" },
    ],
  },
];

const TechStack = () => {
  const baseURL = import.meta.env.BASE_URL; // Dynamically resolve base path

  // Spring transition config
  const springConfig = {
    type: "spring",
    stiffness: 50,
    damping: 5,
  };

  return (
    <div className="w-full max-w-2xl grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-6 p-4 pt-6">
      {techGroups.map(({ name, technologies }) => (
        <div key={name}>
          <h2
            className="mb-3 text-sm font-semibold uppercase tracking-widest text-purple-200"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {name}
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {technologies.map(({ src, alt, link }) => (
              <motion.img
                key={src}
                whileHover={{ rotate: 360 }} // Rotate once on hover
                transition={springConfig} // Smooth spring animation
                onClick={() => window.open(link, "_blank", "noopener")}
                src={`${baseURL}images/${src}`}
                alt={alt}
                className="size-[6vh] object-contain cursor-pointer"
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TechStack;
