import { useRef, useCallback, useMemo } from "react";
import {
  faReact,
  faLinkedin,
  faGithub,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import {
  About,
  Experience,
  Icon,
  Projects,
  Contact,
  CookieSettingsButton,
  Navbar,
  Starfield,
} from "../components";

const LICENSE_ICONS = [
  { src: "cc.svg", alt: "Creative Commons" },
  { src: "by.svg", alt: "Attribution" },
  { src: "nc.svg", alt: "NonCommercial" },
  { src: "sa.svg", alt: "ShareAlike" },
];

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
            className="w-full px-4 pt-[12vh] pb-12"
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
              <Icon className="text-[3em]" icon={faLinkedin} />
            </a>
            <a
              href="https://github.com/DiogoPCastelos/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-white hover:text-secondary"
            >
              <Icon className="text-[3em]" icon={faGithub} />
            </a>
            <a
              href="mailto:main@diogopcastelos.pt"
              aria-label="Email"
              className="text-white hover:text-secondary"
            >
              <Icon className="text-[3em]" icon={faEnvelope} />
            </a>
          </div>

          {/* License Section */}
          <div className="flex pt-2 flex-row justify-center">
            {LICENSE_ICONS.map(({ src, alt }) => (
              <img
                key={src}
                src={`${import.meta.env.BASE_URL}images/cc/${src}`}
                alt={alt}
                className="h-[22px] ml-[3px]"
              />
            ))}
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
            Made with Vite <Icon icon={faReact} /> + TailwindCSS
          </div>
          <CookieSettingsButton className="mt-2 text-sm text-gray-400 underline underline-offset-4 hover:text-white transition-colors cursor-pointer" />
        </footer>
      </div>
    </div>
  );
}

export default HomePage;
