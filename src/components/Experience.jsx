import { motion } from "framer-motion";
import { experienceData, glassCardShadow } from "../constants/constants.js";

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

    <ol className="relative ml-2 pl-6 sm:pl-10 border-l border-white/20 space-y-8">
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
            className="absolute top-10 -left-6 sm:-left-10 -translate-x-1/2 size-3 rounded-full bg-gradient-to-r from-purple-400 to-blue-400"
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

            {tags && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <li
                    key={tag}
                    className="px-3 py-1 text-sm text-gray-200 rounded-full bg-white/5 border border-white/10"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </motion.li>
      ))}
    </ol>
  </section>
);

export default Experience;
