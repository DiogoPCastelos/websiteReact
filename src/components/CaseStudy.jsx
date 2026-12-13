import { motion } from "framer-motion";
import { glassCardShadow } from "../constants/constants.js";

const sections = [
  {
    title: "Problem",
    text: "Aptoide's first-level OBB and image mirrors ran on 8 servers, cost €1,399/month, and had 16 critical end-of-life warnings.",
  },
  {
    title: "What I built",
    text: "Jenkins jobs plus Ansible roles to provision the mirrors, a live migration to new hardware, and an OS move to Rocky Linux 9 with security rules applied as code.",
  },
  {
    title: "Result",
    text: "4 servers, zero downtime, €402/month (−71%), tolerant to one mirror failure per type, delivered ahead of the 10-week plan.",
  },
  // TODO(diogo): write a real debugging story, then uncomment to publish it.
  // Keep it general: no internal hostnames, IPs or confidential details.
  // {
  //   title: "Something that broke and how I fixed it",
  //   text: "What you saw, how you found the root cause, what you changed.",
  // },
];

const CaseStudy = () => (
  <motion.article
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1.2, ease: "easeOut" }}
    className="w-full max-w-4xl p-6 sm:p-10 bg-white/5 rounded-[24px] border border-white/10"
    style={{ boxShadow: glassCardShadow, fontFamily: "'Inter', sans-serif" }}
  >
    <p className="text-sm font-semibold uppercase tracking-widest text-purple-200">
      Case study
    </p>
    <h2
      className="mt-2 text-3xl font-semibold tracking-tight text-white"
      style={{ fontFamily: "Poppins, sans-serif" }}
    >
      Aptoide mirror fleet migration
    </h2>
    <dl className="mt-4 space-y-4 text-lg leading-relaxed">
      {sections.map(({ title, text }) => (
        <div key={title}>
          <dt className="font-semibold text-white">{title}</dt>
          <dd className="text-gray-300">{text}</dd>
        </div>
      ))}
    </dl>
  </motion.article>
);

export default CaseStudy;
