import { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import Icon from "./Icon";
import Recaptcha from "./Recaptcha";
import { glassCardShadow, recaptchaSiteKey } from "../constants/constants.js";

const EMAIL = "main@diogopcastelos.pt";
const EMPTY_FORM = {
  name: "",
  email: "",
  message: "",
  website: "", // honeypot
};
const COOLDOWN = 10; // seconds between messages

const fieldClass =
  "w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/15 text-base text-white placeholder-white/40 transition focus:outline-none focus:border-purple-400 focus:bg-white/10 disabled:opacity-60";

const Field = ({ label, as: Tag = "input", ...props }) => (
  <label className="flex flex-col gap-2">
    <span className="text-sm font-medium text-gray-300">{label}</span>
    <Tag className={fieldClass} required {...props} />
  </label>
);

const Contact = () => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("idle"); // idle | unchecked | sending | sent | error
  const [cooldown, setCooldown] = useState(0);
  const [captcha, setCaptcha] = useState(""); // token from the robot check
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const handleChange = ({ target: { name, value } }) =>
    setForm((prev) => ({ ...prev, [name]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending" || cooldown > 0) return;

    // Bots fill hidden fields; pretend it worked.
    if (form.website) {
      setStatus("sent");
      return;
    }
    if (recaptchaSiteKey && !captcha) {
      setStatus("unchecked");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          to_name: "Diogo Castelos",
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          ...(captcha && { "g-recaptcha-response": captcha }),
        },
        import.meta.env.VITE_EMAILJS_USER_ID
      );
      setStatus("sent");
      setForm(EMPTY_FORM);
      setCooldown(COOLDOWN);
    } catch (error) {
      setStatus("error");
      console.error("Error sending email:", error);
    } finally {
      setCaptcha("");
      setAttempt((prev) => prev + 1);
    }
  };

  const sending = status === "sending";

  return (
    <motion.section
      aria-labelledby="contact-heading"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full max-w-4xl mx-auto p-6 sm:p-10 grid md:grid-cols-2 gap-8 md:gap-12 bg-white/5 rounded-[24px] border border-white/10"
      style={{ boxShadow: glassCardShadow, fontFamily: "'Inter', sans-serif" }}
    >
      <div className="flex flex-col items-start">
        <h2
          id="contact-heading"
          className="text-3xl sm:text-4xl font-semibold tracking-tight text-white"
          style={{ fontFamily: "Poppins, sans-serif" }}
        >
          Get in touch
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-gray-300">
          I&apos;m looking for graduate roles from 2027 in infrastructure, SRE,
          platform and DevSecOps. If you have one in mind, or just want to talk
          Linux, send me a message.
        </p>
        <a
          href={`mailto:${EMAIL}`}
          className="mt-6 inline-flex items-center gap-3 text-base sm:text-lg text-purple-200 hover:text-white transition-colors"
        >
          <Icon icon={faEnvelope} />
          {EMAIL}
        </a>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Field
          label="Name"
          type="text"
          name="name"
          autoComplete="name"
          maxLength={100}
          value={form.name}
          onChange={handleChange}
          disabled={sending}
        />
        <Field
          label="Email"
          type="email"
          name="email"
          autoComplete="email"
          maxLength={150}
          value={form.email}
          onChange={handleChange}
          disabled={sending}
        />
        <Field
          label="Message"
          as="textarea"
          name="message"
          rows="5"
          maxLength={3000}
          style={{ resize: "none" }}
          value={form.message}
          onChange={handleChange}
          disabled={sending}
        />

        {/* Honeypot: hidden from humans */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
          className="hidden"
          aria-hidden="true"
        />

        {recaptchaSiteKey && <Recaptcha key={attempt} onChange={setCaptcha} />}
        <button
          type="submit"
          disabled={sending || cooldown > 0}
          className="liquid-glass-tint w-full py-3.5 rounded-full text-lg font-medium text-white cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {sending
            ? "Sending…"
            : cooldown > 0
              ? `Send another in ${cooldown}s`
              : "Send message"}
        </button>
        <p role="status" className="text-center text-base empty:hidden">
          {status === "unchecked" && !captcha && (
            <span className="text-red-300">
              Please tick &quot;I&apos;m not a robot&quot; first. If you
              can&apos;t see it, email me directly.
            </span>
          )}
          {status === "sent" && (
            <span className="text-green-300">
              Message sent. Thanks, I&apos;ll get back to you soon!
            </span>
          )}
          {status === "error" && (
            <span className="text-red-300">
              That didn&apos;t send. Please try again, or email me directly.
            </span>
          )}
        </p>
      </form>
    </motion.section>
  );
};

export default Contact;
