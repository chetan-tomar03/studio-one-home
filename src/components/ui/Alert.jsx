export default function Alert({ variant = "info", title, description, action, children }) {
  return (
    <div className={`ds-alert ds-alert--${variant}`} role={variant === "danger" ? "alert" : "status"}>
      <div className="ds-alert-body">
        {title && <p className="ds-alert-title">{title}</p>}
        {description && <p className="ds-alert-desc">{description}</p>}
        {children}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
