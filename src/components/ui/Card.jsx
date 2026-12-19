export default function Card({
  title,
  subtitle,
  action,
  footer,
  accent,
  compact = false,
  className = "",
  children,
}) {
  const cls = [
    "ds-card",
    compact ? "ds-card--compact" : "",
    accent ? `ds-card--${accent}` : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={cls}>
      {(title || subtitle || action) && (
        <header className="ds-card-header">
          <div>
            {title && <h3 className="ds-card-title">{title}</h3>}
            {subtitle && <p className="ds-card-sub">{subtitle}</p>}
          </div>
          {action}
        </header>
      )}
      {children}
      {footer && <footer className="ds-card-footer">{footer}</footer>}
    </article>
  );
}
