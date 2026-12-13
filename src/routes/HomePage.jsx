import { useState, useRef, useCallback, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faReact,
  faLinkedin,
  faGithub,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { motion, AnimatePresence } from "framer-motion";
import { About, Experience, Projects, Contact, Starfield } from "../components";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const baseURL = import.meta.env.BASE_URL;
  const [aboutVisible, setAboutVisible] = useState(true);
  const [rotation, setRotation] = useState(360);
  const [aboutHeight, setAboutHeight] = useState("100vh");

  const navigate = useNavigate();
  const projectsRef = useRef(null);
  const contactRef = useRef(null);
  const aboutRef = useRef(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setAboutHeight("unset");
    }, 300);
    return () => clearTimeout(timeout);
  }, []);

  const toggleAboutSection = () => {
    setAboutVisible((prev) => {
      setAboutHeight(prev ? 0 : "auto");
      if (!prev) {
        scrollToSection(aboutRef, (12 * window.innerHeight) / 100);
      }
      setRotation(prev ? 0 : 360);

      const newState = !prev;
      if (newState) {
        setTimeout(
          () => scrollToSection(aboutRef, (12 * window.innerHeight) / 100),
          300,
        );
      }
      return newState;
    });
  };

  const scrollToSection = useCallback((ref, offset = 0) => {
    if (ref.current) {
      const y =
        ref.current.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  }, []);

  return (
    <div className="relative bg-black min-h-screen overflow-x-hidden text-textPrimary flex flex-col">
      <div className="relative bg-black min-h-screen overflow-x-hidden text-textPrimary flex flex-col">
        {/* ⭐ Canvas Background (Behind Topbar) */}
        <Starfield />

        {/* Topbar (Now Above Starfield) */}
        <nav
          className="fixed top-5 left-1/2 -translate-x-1/2 w-[95%] z-50 fit py-4 px-8 flex justify-between items-center
  backdrop-blur-[1px] rounded-3xl border-b-[0.2px] border-r-[0.2px] bg-white/2 border-white/30 shadow-[inset_0.6px_0.7px_0px_rgba(255,255,255,0.6)] sm:shadow-[inset_1px_1.78px_0px_rgba(255,255,255,0.6)] overflow-hidden
  before:content-[''] before:absolute before:inset-0 before:rounded-3xl before:bg-[url('/images/figma_texture_glass.png')] before:opacity-20 before:pointer-events-none before:mix-blend-lighten
"
        >
          <button
            onClick={toggleAboutSection}
            className={`relative z-10 transition-transform duration-1000 ease-out ${
              rotation === 360 ? "rotate-[360deg]" : "rotate-0"
            }`}
          >
            <img
              src={`${baseURL}images/ava.webp`}
              alt="Logo"
              className="h-[6vh] sm:h-[8vh] rounded-full shadow-inner border border-white/30 backdrop-blur-md"
            />
          </button>

          <div className="relative z-10 flex space-x-2 sm:space-x-8 text-base font-semibold text-white">
            <button
              onClick={() => navigate("/websites")}
              className="text-sm md:text-xl px-4 py-2 rounded-xl bg-white/5 hover:bg-transparent transition-all duration-300 backdrop-blur-md shadow-[inset_0.6px_0.7px_0px_rgba(255,255,255,0.6)] sm:shadow-[inset_0.6px_0.7px_0px_rgba(255,255,255,0.6)] "
            >
              Web-Portfolio
            </button>
            <a
              href={`${baseURL}/docs/CV - Diogo Piteira Castelos.pdf`}
              download
              className="text-sm md:text-xl px-4 py-2 rounded-xl bg-white/5 hover:bg-transparent transition-all duration-300 backdrop-blur-md shadow-[inset_0.6px_0.7px_0px_rgba(255,255,255,0.6)] sm:shadow-[inset_0.6px_0.7px_0px_rgba(255,255,255,0.6)]"
            >
              CV
            </a>
          </div>
        </nav>

        {/* Main Content */}
        <div className="flex-col mx-0 md:pt-0 pt-12 justify-center overflow-hidden relative z-10">
          <AnimatePresence>
            {aboutVisible && (
              <motion.div
                ref={aboutRef}
                initial={{ opacity: 0, height: 0 }} // Start collapsed
                animate={{ opacity: 1, height: aboutHeight }} // 100vh -> auto
                exit={{ opacity: 0, height: 0 }} // Collapse smoothly
                transition={{ duration: 1, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <About />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Experience Section */}
          <div
            className={`w-full px-4 transition-all duration-1000 ease-in-out ${
              aboutVisible ? "pt-[12vh]" : "pt-[16vh]"
            }`}
          >
            <Experience />
          </div>

          {/* Projects Section */}
          <div ref={projectsRef} className="w-full px-4 pt-[12vh]">
            <Projects />
          </div>

          {/* Contact Section */}
          <div
            ref={contactRef}
            className="max-w-screen-lg opacity-100 max-h-[100vh] mx-auto pt-24 py-4"
          >
            <Contact />
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center z-50 py-4">
          <div className="flex justify-center space-x-6 mb-2">
            <a
              href="https://www.linkedin.com/in/diogopcastelos/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-white hover:text-secondary"
            >
              <FontAwesomeIcon size="3x" icon={faLinkedin} />
            </a>
            <a
              href="https://github.com/DiogoPCastelos/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-white hover:text-secondary"
            >
              <FontAwesomeIcon size="3x" icon={faGithub} />
            </a>
            <a
              href="mailto:main@diogopcastelos.pt"
              aria-label="Email"
              className="text-white hover:text-secondary"
            >
              <FontAwesomeIcon size="3x" icon={faEnvelope} />
            </a>
          </div>

          {/* License Section */}
          <div className="flex pt-2 flex-row justify-center">
            <img
              style={{
                height: "22px",
                marginLeft: "3px",
                verticalAlign: "text-bottom",
              }}
              src="https://mirrors.creativecommons.org/presskit/icons/cc.svg?ref=chooser-v1"
              alt="CC"
            />
            <img
              style={{
                height: "22px",
                marginLeft: "3px",
                verticalAlign: "text-bottom",
              }}
              src="https://mirrors.creativecommons.org/presskit/icons/by.svg?ref=chooser-v1"
              alt="BY"
            />
            <img
              style={{
                height: "22px",
                marginLeft: "3px",
                verticalAlign: "text-bottom",
              }}
              src="https://mirrors.creativecommons.org/presskit/icons/nc.svg?ref=chooser-v1"
              alt="NC"
            />
            <img
              style={{
                height: "22px",
                marginLeft: "3px",
                verticalAlign: "text-bottom",
              }}
              src="https://mirrors.creativecommons.org/presskit/icons/sa.svg?ref=chooser-v1"
              alt="SA"
            />
          </div>
          <div className="text-sm text-gray-500">
            <p>
              <a
                property="dct:title"
                rel="cc:attributionURL"
                href="https://github.com/DiogoPCastelos/websiteReact/tree/main"
                className="hover:text-secondary"
              >
                DiogoPCastelos/websiteReact
              </a>{" "}
              by{" "}
              <a
                rel="cc:attributionURL dct:creator"
                property="cc:attributionName"
                href="https://github.com/DiogoPCastelos"
                className="hover:text-secondary"
              >
                Diogo Piteira Castelos
              </a>{" "}
              is licensed under <a className="font-bold">CC BY-NC-SA 4.0</a>.
            </p>
          </div>
          <div className="text-sm text-gray-400">
            Made with Vite <FontAwesomeIcon icon={faReact} /> + TailwindCSS
          </div>
        </footer>
      </div>
    </div>
  );
}

export default HomePage;
