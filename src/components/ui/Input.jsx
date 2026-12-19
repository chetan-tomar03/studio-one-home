export default function Input({
  label,
  hint,
  error,
  as = "input",
  id,
  className = "",
  children,
  ...rest
}) {
  const cls = ["ds-input", error ? "ds-input--error" : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <label className="ds-field" htmlFor={id}>
      {label && <span className="ds-field-label">{label}</span>}
      {as === "select" ? (
        <select id={id} className={cls} aria-invalid={Boolean(error) || undefined} {...rest}>
          {children}
        </select>
      ) : (
        <input id={id} className={cls} aria-invalid={Boolean(error) || undefined} {...rest} />
      )}
      {(error || hint) && (
        <span className={`ds-field-hint ${error ? "ds-field-hint--error" : ""}`}>
          {error || hint}
        </span>
      )}
    </label>
  );
}
