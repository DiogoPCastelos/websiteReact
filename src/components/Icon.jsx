// Draws a FontAwesome icon from its raw path data. The icon packages are only
// data, so this avoids shipping the whole FontAwesome runtime.
const Icon = ({ icon: { icon }, className = "" }) => {
  const [width, height, , , path] = icon;
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${width} ${height}`}
      fill="currentColor"
      className={`inline-block h-[1em] w-auto align-[-0.125em] ${className}`}
    >
      <path d={path} />
    </svg>
  );
};

export default Icon;
