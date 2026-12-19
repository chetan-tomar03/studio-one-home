const DEFAULT_LABELS = {
  waiting_client: "Waiting on client",
  waiting_us: "Waiting on us",
  blocked: "Blocked",
  overdue: "Overdue",
  on_track: "On track",
  paid: "Paid",
  done: "Done",
  neutral: "Neutral",
};

export default function StatusTag({ status = "neutral", label, showDot = true, className = "" }) {
  const text = label ?? DEFAULT_LABELS[status] ?? status;
  return (
    <span className={`ds-tag ds-tag--${status} ${className}`.trim()}>
      {showDot && <span className="ds-tag-dot" aria-hidden="true" />}
      {text}
    </span>
  );
}
