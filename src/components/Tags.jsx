const Tags = ({ items, label, className = "" }) => (
  <ul aria-label={label} className={`flex flex-wrap gap-2 ${className}`}>
    {items.map((item) => (
      <li
        key={item}
        className="px-3 py-1 text-sm text-gray-200 rounded-full bg-white/5 border border-white/10"
      >
        {item}
      </li>
    ))}
  </ul>
);

export default Tags;
