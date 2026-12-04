export function Kicker({ children, className = "" }) {
  return (
    <div
      className={`flex items-center gap-3 text-sm font-semibold text-accent before:h-px before:w-7 before:bg-accent before:content-[''] ${className}`}
    >
      {children}
    </div>
  );
}

export default function SectionHead({
  kicker,
  kickerClassName = "",
  title,
  text,
  dark = false,
  className = "",
}) {
  return (
    <div className={`mb-14 max-w-[640px] ${className}`}>
      <Kicker className={kickerClassName}>{kicker}</Kicker>
      <h2 className="mt-4 mb-[18px] text-[clamp(34px,4.2vw,54px)]">{title}</h2>
      {text && (
        <p className={`max-w-[520px] ${dark ? "text-white/70" : "text-muted"}`}>
          {text}
        </p>
      )}
    </div>
  );
}
