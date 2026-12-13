import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "analytics-consent";

// Storage can be blocked (private mode, strict settings). In that case the
// choice only lasts until the page is closed.
const readChoice = () => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

const saveChoice = (choice) => {
  try {
    localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Nothing to do: the banner will ask again next time.
  }
};

// Earlier versions of the site set these without asking.
const clearAnalyticsCookies = () => {
  const domain = location.hostname.replace(/^www\./, "");
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!/^_ga(_|$)/.test(name)) continue;
    document.cookie = `${name}=; max-age=0; path=/`;
    document.cookie = `${name}=; max-age=0; path=/; domain=${domain}`;
  }
};

const buttonClass =
  "flex-1 sm:flex-none px-5 py-2 rounded-full text-base font-medium text-white bg-white/10 border border-white/20 hover:bg-white/20 transition-colors cursor-pointer";

const OPEN_EVENT = "open-cookie-settings";

export const CookieSettingsButton = ({ className }) => (
  <button
    className={className}
    onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
  >
    Cookie settings
  </button>
);

const CookieConsent = () => {
  const [choice, setChoice] = useState(readChoice);
  const [reopened, setReopened] = useState(false);
  const bannerRef = useRef(null);

  // Firebase is downloaded only after the visitor accepts.
  useEffect(() => {
    if (choice !== "accepted") return;
    let cancelled = false;
    const loading = import("../analytics");
    loading
      .then(({ startAnalytics }) => !cancelled && startAnalytics())
      .catch((error) => console.warn("Analytics not loaded:", error));

    // Runs when the visitor changes their mind.
    return () => {
      cancelled = true;
      loading
        .then(({ stopAnalytics }) => stopAnalytics())
        .catch(() => {})
        .finally(clearAnalyticsCookies);
    };
  }, [choice]);

  useEffect(() => {
    const open = () => setReopened(true);
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  useEffect(() => {
    if (reopened) bannerRef.current?.focus();
  }, [reopened]);

  const decided = choice === "accepted" || choice === "declined";
  if (decided && !reopened) return null;

  const choose = (value) => {
    saveChoice(value);
    if (value === "declined") clearAnalyticsCookies();
    setChoice(value);
    setReopened(false);
  };

  return (
    <section
      ref={bannerRef}
      tabIndex={-1}
      aria-label="Cookie consent"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] sm:w-max flex flex-col sm:flex-row items-center gap-3 sm:gap-6 p-4 sm:py-3 sm:pl-6 sm:pr-3 rounded-[24px] sm:rounded-full liquid-glass focus:outline-none"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <p className="text-base text-white text-center">
        This site uses analytics cookies.
        {decided && ` You ${choice} them.`}
      </p>
      <div className="flex gap-2 w-full sm:w-auto">
        <button className={buttonClass} onClick={() => choose("accepted")}>
          Accept
        </button>
        <button className={buttonClass} onClick={() => choose("declined")}>
          Decline
        </button>
      </div>
    </section>
  );
};

export default CookieConsent;
