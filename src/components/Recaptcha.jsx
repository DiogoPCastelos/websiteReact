import { useEffect, useRef } from "react";
import { recaptchaSiteKey } from "../constants/constants.js";

const FULL_WIDTH = 304; // px, narrower forms get Google's compact box

let api = null;
const loadApi = () =>
  (api ??= new Promise((resolve, reject) => {
    window.onRecaptchaLoad = () => resolve(window.grecaptcha);
    const script = document.createElement("script");
    script.src =
      "https://www.google.com/recaptcha/api.js?render=explicit&onload=onRecaptchaLoad";
    script.onerror = () => {
      api = null; // the next try loads it again
      script.remove();
      reject(new Error("reCAPTCHA didn't load"));
    };
    document.head.append(script);
  }));

// "I'm not a robot" box for the form around it. EmailJS checks the token it
// gives before sending. Each token works once: change `key` for a new box.
const Recaptcha = ({ onChange }) => {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    const form = root.closest("form");
    const box = document.createElement("div");
    let mounted = true;

    const show = () =>
      loadApi()
        .then((grecaptcha) => {
          if (!mounted || box.isConnected) return;
          root.append(box);
          grecaptcha.render(box, {
            sitekey: recaptchaSiteKey,
            theme: "dark",
            size: form.clientWidth < FULL_WIDTH ? "compact" : "normal",
            callback: onChange,
            "expired-callback": () => onChange(""),
            "error-callback": () => onChange(""),
          });
        })
        .catch((error) => console.warn(error));

    // Google's script stays out of the page until someone uses the form.
    if (api) show();
    form.addEventListener("focusin", show);
    form.addEventListener("submit", show);
    return () => {
      mounted = false;
      form.removeEventListener("focusin", show);
      form.removeEventListener("submit", show);
      box.remove();
    };
  }, [onChange]);

  return <div ref={ref} className="flex justify-center empty:hidden" />;
};

export default Recaptcha;
