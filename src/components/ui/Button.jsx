export default function Button({
  variant = "secondary",
  size = "md",
  as = "button",
  className = "",
  children,
  ...rest
}) {
  const cls = [
    "ds-btn",
    variant !== "secondary" ? `ds-btn--${variant}` : "",
    size === "sm" ? "ds-btn--sm" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (as === "a") {
    return (
      <a className={cls} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={rest.type ?? "button"} className={cls} {...rest}>
      {children}
    </button>
  );
}
