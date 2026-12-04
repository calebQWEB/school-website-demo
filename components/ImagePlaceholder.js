export default function ImagePlaceholder({
  className = "",
  rounded = "rounded-2xl",
  label = "Image placeholder",
}) {
  return (
    <div
      className={`grid place-items-center bg-soft ${rounded} ${className}`}
      role="img"
      aria-label={label}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-14 w-14 text-primary/25"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-4.4 0-8 2.2-8 5v1c0 .6.4 1 1 1h14c.6 0 1-.4 1-1v-1c0-2.8-3.6-5-8-5Z" />
      </svg>
    </div>
  );
}
