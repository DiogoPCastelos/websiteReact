import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown } from "@fortawesome/free-solid-svg-icons";
import LiquidGlass from "./LiquidGlass";

const itemClass =
  "relative rounded-full px-2 min-[360px]:px-2.5 sm:px-5 md:px-7 lg:px-10 py-2 md:py-3.5 text-xs min-[360px]:text-[13px] sm:text-base md:text-lg lg:text-xl font-medium transition-colors duration-300 cursor-pointer";

// sections: [{ label, ref }], in page order.
const Navbar = ({ sections, onNavigate, onAvatarClick, aboutVisible }) => {
  const baseURL = import.meta.env.BASE_URL;
  const [active, setActive] = useState(null);
  const [hovered, setHovered] = useState(null);
  const highlighted = hovered ?? active;

  // Highlight the section currently being read.
  useEffect(() => {
    const onScroll = () => {
      const { scrollHeight } = document.documentElement;
      const { scrollY, innerHeight } = window;
      let current;
      if (scrollY > 0 && scrollY + innerHeight >= scrollHeight - 2) {
        current = sections.at(-1);
      } else if (scrollY > 0) {
        current = sections.findLast(
          ({ ref }) =>
            ref.current?.getBoundingClientRect().top <= innerHeight * 0.4
        );
      }
      setActive(current?.label ?? null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sections]);

  return (
    <nav
      aria-label="Main"
      className="fixed top-4 sm:top-5 left-1/2 -translate-x-1/2 z-50 w-max"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <LiquidGlass className="flex items-center gap-0.5 sm:gap-1 md:gap-3 lg:gap-6 p-1.5 md:p-2.5">
        <button
          onClick={onAvatarClick}
          aria-expanded={aboutVisible}
          aria-label="Show or hide the introduction"
          className="shrink-0 rounded-full cursor-pointer"
        >
          <img
            src={`${baseURL}images/ava.webp`}
            alt="Diogo Piteira Castelos"
            className={`size-10 sm:size-11 md:size-14 lg:size-15 rounded-full ring-1 ring-white/40 transition-transform duration-1000 ease-out ${
              aboutVisible ? "rotate-[360deg]" : "rotate-0"
            }`}
          />
        </button>

        <div className="flex items-center lg:gap-2" onMouseLeave={() => setHovered(null)}>
          {sections.map(({ label, ref }) => (
            <button
              key={label}
              onClick={() => onNavigate(ref)}
              onMouseEnter={() => setHovered(label)}
              aria-current={active === label ? "true" : undefined}
              className={`${itemClass} ${
                highlighted === label ? "text-white" : "text-white/85"
              }`}
            >
              {highlighted === label && (
                <motion.span
                  layoutId="nav-highlight"
                  className="liquid-glass-drop absolute inset-0 rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative">{label}</span>
            </button>
          ))}
        </div>

        <a
          href={`${baseURL}docs/CV - Diogo Piteira Castelos.pdf`}
          download
          aria-label="Download CV (PDF)"
          className={`${itemClass} liquid-glass-tint flex items-center gap-1.5 sm:gap-2 text-white`}
        >
          CV
          <FontAwesomeIcon icon={faArrowDown} className="text-[0.8em]" />
        </a>
      </LiquidGlass>
    </nav>
  );
};

export default Navbar;
