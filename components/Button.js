import Link from "next/link";

const variants = {
  gold: "bg-linear-160 from-accent-light to-accent text-primary shadow-lg shadow-accent/30",
  ghost: "border-white/35 text-white hover:bg-white/10",
  outline: "border-primary/25 text-primary hover:bg-primary hover:text-white",
  pill: "border-accent-light text-accent-light hover:bg-accent-light hover:text-primary",
};

const sizes = {
  md: "px-7 py-3.5 text-[14.5px]",
  sm: "px-5 py-2.5 text-[14.5px]",
  hero: "px-[clamp(24px,4vw,36px)] py-[clamp(14px,2vw,18px)] text-[clamp(15px,2.15vw,19px)]",
};

export default function Button({
  href,
  variant = "gold",
  size = "md",
  className = "",
  children,
  ...props
}) {
  const cls = `inline-flex items-center justify-center rounded-full border border-transparent font-semibold transition hover:-translate-y-0.5 ${variants[variant]} ${sizes[size]} ${className}`;
  if (href) {
    return (
      <Link href={href} className={cls} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}
