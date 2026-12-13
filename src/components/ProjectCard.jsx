import { useMemo, useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { glassCardShadow } from "../constants/constants.js";
import Tags from "./Tags";

const IMAGE_SIZE = 80;
const MIN_SPACING = 80;

// Scatter one icon per technology, avoiding overlaps where possible.
const generateTechPositions = (tech, containerSize) => {
  const usedPositions = [];
  return tech.map(() => {
    let x,
      y,
      isValid,
      attempts = 0;
    do {
      x =
        Math.random() * (containerSize.width - IMAGE_SIZE) -
        containerSize.width / 2;
      y =
        Math.random() * (containerSize.height - IMAGE_SIZE) -
        containerSize.height / 2;
      isValid = usedPositions.every(
        (pos) => Math.hypot(pos.x - x, pos.y - y) > MIN_SPACING
      );
      attempts++;
    } while (!isValid && attempts < 50);
    usedPositions.push({ x, y });
    return { x, y, rotate: Math.random() * 90 - 45 };
  });
};

const ProjectCard = ({ project }) => {
  const baseURL = import.meta.env.BASE_URL;
  const cardRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const isInView = useInView(cardRef);
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      setContainerSize({ width: rect.width - 40, height: rect.height - 40 });
    }, 300);
    return () => clearTimeout(timeout);
  }, []);

  const handleMouseMove = (e) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      setMousePosition({ x, y });
    }
  };

  const techPositions = useMemo(
    () => generateTechPositions(project.tech, containerSize),
    [project.tech, containerSize]
  );

  // Projects without a public repo (link: null) render as a plain card.
  const Card = project.link ? motion.a : motion.div;
  const linkProps = project.link
    ? { href: project.link, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Card
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setMousePosition({ x: 0, y: 0 });
      }}
      {...linkProps}
      className={`relative w-full max-w-4xl p-6 sm:p-10 overflow-hidden group bg-white/5 rounded-[24px] border border-white/10 ${
        project.link ? "hover:bg-white/10 hover:border-purple-300/50" : ""
      }`}
      style={{
        boxShadow: glassCardShadow,
        transform: "perspective(1000px)",
        transition: "all 0.3s ease",
      }}
    >
      {/* Inner distortion */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${
            (mousePosition.x + 1) * 50
          }% ${
            (mousePosition.y + 1) * 50
          }%, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 30%, transparent 80%)`,
          mixBlendMode: "screen",
          filter: "blur(30px)",
          opacity: 0.3,
          transform: `translate(${mousePosition.x * 10}px, ${
            mousePosition.y * 10
          }px)`,
          transition: "all 0.3s ease",
        }}
      />

      {/* Edge glow */}
      <div
        className="absolute inset-0 z-0 pointer-events-none rounded-[24px]"
        style={{
          background: `linear-gradient(to right, rgba(255,255,255,0.08), rgba(255,255,255,0.02), rgba(255,255,255,0.08))`,
          opacity: isHovered ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      />

      {/* Tech Icons */}
      <motion.div
        className="absolute z-0 inset-0 flex justify-center items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: isInView ? 1 : 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        {techPositions.map(({ x, y, rotate }, index) => (
          <motion.img
            key={index}
            initial={{ opacity: 0, scale: 0.85, x, y, rotate }}
            animate={{
              opacity: isInView ? 1 : 0,
              scale: isInView ? 1 : 0,
              x,
              y,
              rotate,
            }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            whileHover={{ scale: 1.3 }}
            src={`${baseURL}images/${project.tech[index]}`}
            alt=""
            className="absolute blur-[2px] brightness-60 w-[5vh] h-[5vh] object-contain"
          />
        ))}
      </motion.div>

      {/* Text Content */}
      <div className="relative z-10">
        <h2
          className={`text-3xl font-semibold tracking-tight text-white transition-colors duration-300 ${
            project.link ? "group-hover:text-purple-200" : ""
          }`}
          style={{ fontFamily: "Poppins, sans-serif" }}
        >
          {project.name}
        </h2>

        <p
          className="mt-4 text-gray-300 leading-relaxed text-lg"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {project.description}
        </p>

        <div
          className="mt-6 flex flex-wrap items-center justify-between gap-4"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          <Tags items={project.tags} label="Stack" />
          {project.link && (
            <span className="ml-auto text-base font-medium text-purple-200 group-hover:text-white transition-colors duration-300">
              GitHub{" "}
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </span>
          )}
        </div>
      </div>
    </Card>
  );
};

export default ProjectCard;
