import TechStack from "./TechStack";
import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";

const About = () => {
  const fullName = "Diogo Piteira Castelos";
  const [displayedText, setDisplayedText] = useState("");
  const [isBlinking, setIsBlinking] = useState(true);
  const aboutRef = useRef(null);

  useEffect(() => {
    let index = 0;
    const typingInterval = setInterval(() => {
      if (index < fullName.length) {
        setDisplayedText(fullName.slice(0, index + 1));
        index++;
      } else {
        clearInterval(typingInterval);
      }
    }, 150);

    return () => clearInterval(typingInterval);
  }, []);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking((prev) => !prev);
    }, 800);

    return () => clearInterval(blinkInterval);
  }, []);

  return (
    <motion.div
      ref={aboutRef} // Reference for measuring height
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.5, ease: "easeOut" }}
      className="relative w-full flex flex-col md:flex-row min-h-[99vh] bg-transparent px-4 sm:px-6 md:px-10 lg:px-16 h-auto py-6 pt-[12vh] md:pt-[calc(8vh+80px)]"
    >
      {/* Left Section - Name and Tech */}
      <div className="flex-1 flex flex-col justify-center items-center text-white text-center px-4">
        <h1
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight"
          style={{ fontFamily: "Poppins, sans-serif" }}
        >
          {displayedText}
          <motion.span
            animate={{ opacity: isBlinking ? 1 : 0 }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          >
            |
          </motion.span>
        </h1>
        <p
          className="text-lg sm:text-xl md:text-2xl lg:text-3xl mt-4 opacity-80"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Infrastructure & Linux Engineer
        </p>
        <p
          className="text-base sm:text-lg md:text-xl lg:text-2xl opacity-80"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          DevSecOps · Automation · Reliability
        </p>
        <TechStack />
      </div>

      {/* Right Section - Description */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: window.outerWidth > 800 ? 30 : 0 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
        className="flex-1 flex flex-col justify-center px-8 sm:px-0 text-white space-y-2 sm:space-y-4 lg:space-y-6 max-w-full"
      >
        <p
          className="text-xl leading-relaxed"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Hi, I&apos;m <strong>Diogo Piteira Castelos</strong>, a Computer
          Engineering student at <strong>NOVA University Lisbon</strong>{" "}
          (graduating July 2027).
        </p>
        <p
          className="text-xl leading-relaxed"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          I work on <strong>Linux infrastructure and automation</strong>. At{" "}
          <strong>Aptoide</strong> I automated and live-migrated a production
          mirror fleet onto Rocky Linux 9 with Ansible and Jenkins: 8 → 4
          servers, zero downtime and 71% lower cost. I like finding the root
          cause of a problem, not just fixing the symptom.
        </p>
        <p
          className="text-xl leading-relaxed"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          I&apos;m looking for <strong>graduate roles from 2027</strong> in
          infrastructure, SRE, platform and DevSecOps, in Lisbon or abroad.
        </p>
        <p
          className="italic text-blue-200 sm:block text-xl leading-relaxed"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          They say the sky is never the same twice—just like this page. Refresh,
          and you will get a brand-new sky. Unique to this moment in time we are
          sharing.
        </p>
      </motion.div>
    </motion.div>
  );
};

export default About;
