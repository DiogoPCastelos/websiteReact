import { useEffect, useId, useRef, useState } from "react";

const BEND = 24; // px, how far the rim pulls in what's behind it

// Only Chromium can run an SVG filter on the backdrop. Elsewhere the glass
// falls back to a plain frosted blur.
const canRefract = "userAgentData" in navigator;

// Draw a displacement map for a capsule: neutral grey in the middle, and
// stronger towards the rim, like the curved edge of a thick piece of glass.
// Red is the horizontal shift, green is the vertical one.
const createLensMap = (width, height) => {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  const image = ctx.createImageData(width, height);
  const radius = height / 2;
  const bezel = radius * 0.6;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const centerX = Math.min(Math.max(x, radius), width - radius);
      const dx = x - centerX;
      const dy = y - radius;
      const distance = Math.hypot(dx, dy) || 1;
      const depth = Math.min(Math.max((radius - distance) / bezel, 0), 1);
      const strength = (1 - depth) ** 2;
      const i = (y * width + x) * 4;
      image.data[i] = 128 - (dx / distance) * strength * 127;
      image.data[i + 1] = 128 - (dy / distance) * strength * 127;
      image.data[i + 2] = 128;
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas.toDataURL();
};

// Capsule-shaped pane that bends and lights the content behind it.
const LiquidGlass = ({ className = "", children }) => {
  const ref = useRef(null);
  const filterId = `liquid-glass-${useId().replace(/:/g, "")}`;
  const [lens, setLens] = useState(null);

  useEffect(() => {
    if (!canRefract) return;
    const observer = new ResizeObserver(() => {
      const width = ref.current?.offsetWidth;
      const height = ref.current?.offsetHeight;
      if (!width || !height) return;
      setLens({ width, height, map: createLensMap(width, height) });
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`relative isolate rounded-full ${className}`}>
      {lens && (
        <svg aria-hidden="true" className="absolute size-0">
          <filter
            id={filterId}
            x="0"
            y="0"
            width={lens.width}
            height={lens.height}
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              href={lens.map}
              x="0"
              y="0"
              width={lens.width}
              height={lens.height}
              preserveAspectRatio="none"
              result="lens"
            />
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="soft" />
            <feDisplacementMap
              in="soft"
              in2="lens"
              scale={BEND * 2}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>
      )}
      <div
        aria-hidden="true"
        className="liquid-glass absolute inset-0 -z-10 rounded-full"
        style={
          lens && {
            backdropFilter: `url(#${filterId}) saturate(1.8)`,
          }
        }
      />
      {children}
    </div>
  );
};

export default LiquidGlass;
