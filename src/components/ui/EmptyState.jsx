export default function EmptyState({ icon = "○", title, description, action }) {
  return (
    <div className="ds-empty">
      <div className="ds-empty-icon" aria-hidden="true">
        {icon}
      </div>
      <h3 className="ds-empty-title">{title}</h3>
      {description && <p className="ds-empty-desc">{description}</p>}
      {action && <div className="ds-empty-action">{action}</div>}
    </div>
  );
}
