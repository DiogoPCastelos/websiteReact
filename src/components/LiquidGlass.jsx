import { useEffect, useId, useMemo, useRef, useState } from "react";

const BEND = 24; // px, how far the rim pulls in what's behind it

// Only Chromium can run an SVG filter on the backdrop. Elsewhere the glass
// falls back to a plain frosted blur.
const canRefract = "userAgentData" in navigator;

// Draw the displacement map for a circle: neutral grey in the middle, and
// stronger towards the rim, like the curved edge of a thick piece of glass.
// Red is the horizontal shift, green is the vertical one. Its two halves are
// the ends of the capsule; its middle column, stretched, is everything between
// them. That way a change of width never needs a new map.
const createLensMaps = (height) => {
  const radius = Math.ceil(height / 2);
  const size = radius * 2;
  const bezel = radius * 0.6;
  const image = new ImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = x + 0.5 - radius;
      const dy = y + 0.5 - radius;
      const distance = Math.hypot(dx, dy);
      const depth = Math.min(Math.max((radius - distance) / bezel, 0), 1);
      const strength = (1 - depth) ** 2;
      const i = (y * size + x) * 4;
      image.data[i] = 128 - (dx / distance) * strength * 127;
      image.data[i + 1] = 128 - (dy / distance) * strength * 127;
      image.data[i + 2] = 128;
      image.data[i + 3] = 255;
    }
  }

  const slice = (x, width) => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = size;
    canvas.getContext("2d").putImageData(image, -x, 0);
    return canvas.toDataURL();
  };
  return {
    radius,
    left: slice(0, radius),
    middle: slice(radius, 1),
    right: slice(radius, radius),
  };
};

// Capsule-shaped pane that bends and lights the content behind it.
const LiquidGlass = ({ className = "", children }) => {
  const ref = useRef(null);
  const filterId = `liquid-glass-${useId().replace(/:/g, "")}`;
  const [size, setSize] = useState(null);
  const height = size?.height;
  const lens = useMemo(() => height && createLensMaps(height), [height]);

  useEffect(() => {
    if (!canRefract) return;
    const observer = new ResizeObserver(() => {
      const width = ref.current?.offsetWidth;
      const height = ref.current?.offsetHeight;
      if (!width || !height) return;
      setSize({ width, height });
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
            width={size.width}
            height={size.height}
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            {[
              // The middle overlaps the ends by a pixel to avoid seams.
              [lens.middle, lens.radius - 1, size.width - lens.radius * 2 + 2],
              [lens.left, 0, lens.radius],
              [lens.right, size.width - lens.radius, lens.radius],
            ].map(([href, x, width], i) => (
              <feImage
                key={i}
                href={href}
                x={x}
                y="0"
                width={width}
                height={size.height}
                preserveAspectRatio="none"
                result={`part${i}`}
              />
            ))}
            <feMerge result="lens">
              <feMergeNode in="part0" />
              <feMergeNode in="part1" />
              <feMergeNode in="part2" />
            </feMerge>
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
