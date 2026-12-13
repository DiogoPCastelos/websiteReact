import { motion } from "framer-motion";
import { glassCardShadow } from "../constants/constants.js";

const stack = [
  "Rocky Linux 9",
  "Debian",
  "Ansible",
  "Jenkins",
  "NGINX",
  "Bash",
  "JavaScript",
];

const Heading = ({ children }) => (
  <h3 className="mt-8 mb-2 text-xl font-semibold text-white">{children}</h3>
);

const List = ({ children }) => (
  <ul className="list-disc pl-5 space-y-2">{children}</ul>
);

const Strong = ({ children }) => (
  <strong className="font-semibold text-white">{children}</strong>
);

const CaseStudy = () => (
  <motion.article
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1.2, ease: "easeOut" }}
    className="w-full max-w-4xl p-6 sm:p-10 bg-white/5 rounded-[24px] border border-white/10 text-lg leading-relaxed text-gray-300"
    style={{ boxShadow: glassCardShadow, fontFamily: "'Inter', sans-serif" }}
  >
    <p className="text-sm font-semibold uppercase tracking-widest text-purple-200">
      Case study
    </p>
    <h2
      className="mt-2 text-3xl font-semibold tracking-tight text-white"
      style={{ fontFamily: "Poppins, sans-serif" }}
    >
      Rebuilding Aptoide&apos;s first-level mirrors
    </h2>
    <p className="mt-2 text-base text-gray-400">
      Infrastructure & Security Intern · Aptoide · Lisbon · Jul–Sep 2025
    </p>
    <p className="text-base text-gray-400">
      Mentor: Tiago Fournigault · Co-mentor: Paulo Trezentos
    </p>

    <Heading>The problem</Heading>
    <p>
      Aptoide&apos;s first-level mirrors, which serve Android app files (OBBs)
      and images to users, ran on 8 servers with an end-of-life OS and 16
      critical warnings.
    </p>

    <Heading>What I built</Heading>
    <List>
      <li>
        <Strong>Consolidated 8 → 4 servers</Strong> while keeping content
        sharded across mirrors with redundancy. If any one mirror fails, the
        content is still served.
      </li>
      <li>
        <Strong>Automated the setup</Strong> with Jenkins jobs and Ansible
        roles, so mirrors are configured from code instead of by hand.
      </li>
      <li>
        <Strong>Migrated legacy shell scripts to Ansible.</Strong> Across both
        projects I rewrote much of the old Bash provisioning as idempotent
        Ansible roles, so running the same setup twice is safe and the
        configuration is readable and versioned.
      </li>
      <li>
        <Strong>Migrated live traffic with zero downtime</Strong> and moved the
        fleet to Rocky Linux 9.
      </li>
    </List>

    <Heading>What broke, and what I did about it</Heading>
    <p>
      The old setup came from legacy integrations: to change anything on a
      server, even a single config rule, you had to fully rebuild and remount
      it. That made every small update slow and risky.
    </p>
    <p className="mt-4 mb-2">
      So my second project fixed the process itself. I wrote two Ansible roles:
    </p>
    <List>
      <li>
        <Strong>Apply Security Rules:</Strong> updates a server&apos;s
        configuration and security rules in place, without a rebuild and with no
        downtime.
      </li>
      <li>
        <Strong>Decommission:</Strong> retires servers that are no longer
        needed, cleanly and repeatably.
      </li>
    </List>

    <Heading>Results</Heading>
    <List>
      <li>
        <Strong>4 servers instead of 8</Strong>, tolerant to one mirror failure
        per type
      </li>
      <li>
        <Strong>71% lower</Strong> monthly cost
      </li>
      <li>
        <Strong>16 critical EOL warnings</Strong> cleared
      </li>
      <li>
        Config changes no longer need a full rebuild, which saves the infra team
        time on every update
      </li>
      <li>
        Delivered ahead of the 10-week plan and presented to the company
      </li>
      <li>
        <Strong>
          Legacy Bash provisioning replaced by idempotent Ansible roles
        </Strong>
      </li>
    </List>

    <Heading>Also worked on</Heading>
    <p>
      <Strong>Anbox (Android in a container):</Strong> investigated adding
      keyboard input to Anbox using its JavaScript SDK. Built a detailed logging
      system inside Anbox that records every touch event, to trace how input
      flows through it.
    </p>

    <ul aria-label="Stack" className="mt-8 flex flex-wrap gap-2">
      {stack.map((tag) => (
        <li
          key={tag}
          className="px-3 py-1 text-sm text-gray-200 rounded-full bg-white/5 border border-white/10"
        >
          {tag}
        </li>
      ))}
    </ul>
  </motion.article>
);

export default CaseStudy;
