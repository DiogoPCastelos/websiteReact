import { motion } from "framer-motion";

const technologies = [
  // Infrastructure
  { src: "linux.webp", alt: "linux", link: "https://www.linux.org" },
  // TODO(diogo): add icon
  // { src: "rocky.webp", alt: "rocky linux", link: "https://rockylinux.org" },
  { src: "bash.webp", alt: "bash", link: "https://www.gnu.org/software/bash/" },
  // TODO(diogo): add icon
  // { src: "ansible.webp", alt: "ansible", link: "https://docs.ansible.com" },
  // TODO(diogo): add icon
  // { src: "jenkins.webp", alt: "jenkins", link: "https://www.jenkins.io" },
  { src: "docker.webp", alt: "docker", link: "https://docker.com" },
  // TODO(diogo): add icon
  // { src: "nginx.webp", alt: "nginx", link: "https://nginx.org" },
  { src: "git.webp", alt: "git", link: "https://git-scm.com" },
  // Languages
  // TODO(diogo): add icon
  // { src: "ocaml.webp", alt: "ocaml", link: "https://ocaml.org" },
  { src: "java.webp", alt: "java", link: "https://www.java.com/en/" },
  { src: "c.webp", alt: "c", link: "https://www.c-language.org" },
  {
    src: "asm.webp",
    alt: "assembly",
    link: "https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html",
  },
  {
    src: "js.webp",
    alt: "js",
    link: "https://ecma-international.org/publications-and-standards/standards/ecma-262/",
  },
  // Web
  { src: "react.webp", alt: "react", link: "https://react.dev/" },
  { src: "node.webp", alt: "nodejs", link: "https://nodejs.org/en" },
  { src: "tailwind.webp", alt: "tailwind", link: "https://tailwindcss.com/" },
  { src: "vite.webp", alt: "vite", link: "https://vitejs.dev/" },
  { src: "npm.webp", alt: "npm", link: "http://npmjs.com" },
  { src: "html.webp", alt: "html", link: "https://html.spec.whatwg.org" },
  { src: "css.webp", alt: "css", link: "https://www.w3.org/TR/css/#css" },
  {
    src: "spring.webp",
    alt: "springboot",
    link: "https://spring.io/projects/spring-boot",
  },
  { src: "post.webp", alt: "postsql", link: "https://www.postgresql.org/" },
  { src: "mongo.webp", alt: "mongodb", link: "https://www.mongodb.com" },
  { src: "google.webp", alt: "api", link: "http://console.cloud.google.com" },
  { src: "discord.webp", alt: "discord", link: "http://discord.com" },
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
    <div className="flex flex-wrap justify-center gap-4 p-4">
      {technologies.map(({ src, alt, link }, index) => (
        <motion.img
          key={index}
          whileHover={{ rotate: 360 }} // Rotate once on hover
          transition={springConfig} // Smooth spring animation
          onClick={() => window.open(link, "_blank")} // Increment rotation on touch
          src={`${baseURL}images/${src}`}
          alt={alt}
          className="size-[6vh] object-contain cursor-pointer"
        />
      ))}
    </div>
  );
};

export default TechStack;
