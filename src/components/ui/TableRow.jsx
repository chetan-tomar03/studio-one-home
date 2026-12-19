export function Table({ columns, children, label = "Data table" }) {
  return (
    <div className="ds-table-wrap" role="region" aria-label={label}>
      <table className="ds-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} style={col.align ? { textAlign: col.align } : undefined}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export default function TableRow({ onClick, children }) {
  return (
    <tr
      className={`ds-tr ${onClick ? "ds-tr--clickable" : ""}`.trim()}
      onClick={onClick}
    >
      {children}
    </tr>
  );
}
