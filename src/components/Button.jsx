import { motion } from "framer-motion";

const base =
  "inline-flex min-h-12 cursor-pointer items-center gap-[0.6rem] rounded-full border-0 px-6 py-[0.8rem] text-[0.9rem] font-semibold text-ink transition-[box-shadow,background-color] duration-250";

const variants = {
  p: "bg-linear-100 from-brand to-violet shadow-[0_14px_44px_-14px_rgba(99,102,241,.8)] hover:shadow-[0_20px_50px_-12px_rgba(99,102,241,.95)]",
  g: "bg-white/5 shadow-[inset_0_0_0_1px_rgba(255,255,255,.12)] hover:bg-white/10",
};

/**
 * Link-style button. `variant`: "p" (gradient) or "g" (ghost).
 * Without an `href` (or when `disabled`) it renders a non-interactive
 * placeholder, so unfinished project links never pretend to work.
 */
export default function Button({
  children,
  href,
  external = false,
  variant = "p",
  disabled = false,
  ...rest
}) {
  const classes = `${base} ${variants[variant] ?? variants.p}`;

  if (disabled || !href) {
    return (
      <span
        role="link"
        aria-disabled="true"
        title="Link coming soon"
        className={`${classes} cursor-not-allowed opacity-45`}
      >
        {children}
      </span>
    );
  }

  const externalProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <motion.a
      href={href}
      className={classes}
      whileHover={{ y: -3, scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      {...externalProps}
      {...rest}
    >
      {children}
    </motion.a>
  );
}
