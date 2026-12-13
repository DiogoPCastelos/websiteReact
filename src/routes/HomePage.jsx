import { useRef, useCallback, useMemo } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faReact,
  faLinkedin,
  faGithub,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import {
  About,
  Experience,
  Projects,
  Contact,
  Navbar,
  Starfield,
} from "../components";

function HomePage() {
  const experienceRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);
  const sections = useMemo(
    () => [
      { label: "Experience", ref: experienceRef },
      { label: "Projects", ref: projectsRef },
      { label: "Contact", ref: contactRef },
    ],
    [],
  );

  const scrollToSection = useCallback((ref) => {
    if (ref.current) {
      const y = ref.current.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  }, []);

  return (
    <div className="relative bg-black min-h-screen overflow-x-hidden text-textPrimary flex flex-col">
      <div className="relative bg-black min-h-screen overflow-x-hidden text-textPrimary flex flex-col">
        {/* ⭐ Canvas Background (Behind Topbar) */}
        <Starfield />

        {/* Topbar (Above Starfield) */}
        <Navbar
          sections={sections}
          onNavigate={scrollToSection}
        />

        {/* Main Content */}
        <div className="flex-col mx-0 md:pt-0 pt-12 justify-center overflow-hidden relative z-10">
          <About />

          {/* Experience Section */}
          <div
            ref={experienceRef}
            className="w-full px-4 pt-[12vh]"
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
