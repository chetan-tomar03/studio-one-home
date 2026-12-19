export default function Tabs({ tabs, active, onChange, label = "View tabs" }) {
  return (
    <div className="ds-tabs" role="tablist" aria-label={label}>
      {tabs.map((tab) => {
        const selected = tab.id === active;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            className="ds-tab"
            aria-selected={selected}
            onClick={() => onChange(tab.id)}
          >
            <span>{tab.label}</span>
            {typeof tab.count === "number" && (
              <span className="ds-tab-count">{tab.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
