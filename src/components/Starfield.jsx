import { useEffect, useRef } from "react";

const COLORS = [
  [173, 216, 230],
  [129, 148, 132],
  [255, 255, 224],
  [252, 227, 151],
  [255, 250, 250],
];
const SPRITE_SIZE = 64;
const SOFTNESS = 3; // px, how far each star's glow spreads

const starCount = (width) => (width > 1000 ? 1200 : width > 800 ? 500 : 150);

// Positions are fractions of the viewport, so a resize keeps the same sky.
const createStars = (count) =>
  Array.from({ length: count }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: Math.random() * 1.5 + 1.5,
    brightness: Math.random() * 0.8 + 0.2,
    twinkleSpeed: Math.random() * 0.001 + 0.002,
    color: Math.floor(Math.random() * COLORS.length),
  }));

// One pre-rendered soft dot per colour. Scaling these with drawImage is far
// cheaper than blurring the whole canvas on every frame.
const createSprites = () =>
  COLORS.map(([r, g, b]) => {
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = SPRITE_SIZE;
    const ctx = sprite.getContext("2d");
    const center = SPRITE_SIZE / 2;
    const gradient = ctx.createRadialGradient(
      center,
      center,
      0,
      center,
      center,
      center
    );
    // Gaussian falloff, with the sprite edge at three standard deviations.
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const alpha = i === 10 ? 0 : Math.exp(-4.5 * t * t);
      gradient.addColorStop(t, `rgba(${r}, ${g}, ${b}, ${alpha})`);
    }
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
    return sprite;
  });

const Starfield = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { alpha: false });
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sprites = createSprites();
    let stars = [];
    let width = 0;
    let height = 0;
    let frameId = null;

    const draw = () => {
      ctx.globalAlpha = 1;
      ctx.fillStyle = "black";
      ctx.fillRect(0, 0, width, height);

      const now = Date.now();
      const scrollOffset = reducedMotion.matches ? 0 : window.scrollY * 0.2;
      for (const star of stars) {
        const twinkle = Math.sin(now * star.twinkleSpeed) * 0.5 + 0.5;
        const radius = star.size * (twinkle + 0.5);
        const y =
          (((star.y * height - scrollOffset) % height) + height) % height;
        // Matches the look of a blurred disc: small stars are also fainter.
        const glow = 3 * Math.hypot(SOFTNESS, radius / 2);
        const peak = 1 - Math.exp(-(radius * radius) / (2 * SOFTNESS ** 2));
        ctx.globalAlpha = star.brightness * twinkle * peak;
        ctx.drawImage(
          sprites[star.color],
          star.x * width - glow,
          y - glow,
          glow * 2,
          glow * 2
        );
      }
    };

    const stop = () => {
      cancelAnimationFrame(frameId);
      frameId = null;
    };

    const animate = () => {
      draw();
      frameId = requestAnimationFrame(animate);
    };

    // Animate only while the tab is visible and motion is welcome.
    const update = () => {
      stop();
      if (document.hidden) return;
      if (reducedMotion.matches) draw();
      else animate();
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      // The stars are soft, so there is no need to render at devicePixelRatio.
      canvas.width = width;
      canvas.height = height;
      const count = starCount(width);
      if (stars.length !== count) stars = createStars(count);
      update();
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", update);
    reducedMotion.addEventListener("change", update);

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed top-0 left-0 w-full h-full bg-black block pointer-events-none z-[10]"
    />
  );
};

export default Starfield;
