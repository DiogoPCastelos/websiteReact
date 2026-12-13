import { motion } from "framer-motion";
import { experienceData, glassCardShadow } from "../constants/constants.js";
import Tags from "./Tags";

const Experience = () => (
  <section
    aria-labelledby="experience-heading"
    className="w-full max-w-4xl mx-auto"
  >
    <h2
      id="experience-heading"
      className="text-3xl sm:text-4xl font-semibold tracking-tight text-white text-center mb-10"
      style={{ fontFamily: "Poppins, sans-serif" }}
    >
      Experience
    </h2>

    <ol className="relative sm:ml-2 sm:pl-10 sm:border-l border-white/20 space-y-8">
      {experienceData.map(({ id, org, role, meta, points, tags }) => (
        <motion.li
          key={id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          {/* Timeline dot */}
          <span
            aria-hidden="true"
            className="hidden sm:block absolute top-10 -left-10 -translate-x-1/2 size-3 rounded-full bg-gradient-to-r from-purple-400 to-blue-400"
          />

          <div
            className="p-6 sm:p-10 bg-white/5 rounded-[24px] border border-white/10"
            style={{
              boxShadow: glassCardShadow,
              fontFamily: "'Inter', sans-serif",
            }}
          >
            <h3
              className="text-2xl font-semibold tracking-tight text-white"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              {org}
            </h3>
            {role && <p className="mt-1 text-lg text-purple-200">{role}</p>}
            {meta && <p className="text-base text-gray-400">{meta}</p>}

            {points && (
              <ul className="mt-4 list-disc pl-5 space-y-2 text-lg leading-relaxed text-gray-300">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}

            {tags && <Tags items={tags} label="Stack" className="mt-6" />}
          </div>
        </motion.li>
      ))}
    </ol>
  </section>
);

export default Experience;
