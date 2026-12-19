import { useState } from "react";
import { CLIENTS, FINANCE, HIRING, PROJECTS, SALES } from "../data/studioData.js";
import {
  Button,
  Card,
  EmptyState,
  Input,
  StatusTag,
  Table,
  TableRow,
} from "../components/ui/index.js";

const clientName = (id) => CLIENTS.find((c) => c.id === id)?.name ?? "Studio internal";

export function ProjectsPage() {
  const [query, setQuery] = useState("");
  const [ownerFilter, setOwnerFilter] = useState("all");

  const rows = PROJECTS.filter((p) => {
    if (ownerFilter !== "all" && p.waitingOn !== ownerFilter) return false;
    if (query.trim()) {
      const hay = `${p.id} ${p.title} ${p.brand} ${p.owner} ${clientName(p.clientId)}`.toLowerCase();
      if (!hay.includes(query.trim().toLowerCase())) return false;
    }
    return true;
  });

  return (
    <>
      <header className="page-header">
        <div>
          <p className="t-label">App · 1 of 5</p>
          <h1 className="t-display">Projects</h1>
          <p className="page-subtitle">Deliverables across active client retainers using the shared design system.</p>
        </div>
        <Button as="a" href="#/" size="sm">
          ← Home queue
        </Button>
      </header>

      <Card compact>
        <div className="filter-bar">
          <Input
            id="proj-search"
            label="Search deliverables"
            placeholder="Title, brand, owner, or ID…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Input
            id="proj-owner"
            as="select"
            label="Waiting on"
            value={ownerFilter}
            onChange={(e) => setOwnerFilter(e.target.value)}
          >
            <option value="all">All ownership</option>
            <option value="us">Waiting on us</option>
            <option value="client">Waiting on client</option>
          </Input>
          {(query || ownerFilter !== "all") && (
            <div className="filter-action">
              <Button
                size="sm"
                onClick={() => {
                  setQuery("");
                  setOwnerFilter("all");
                }}
              >
                Clear
              </Button>
            </div>
          )}
        </div>
      </Card>

      {rows.length === 0 ? (
        <EmptyState
          icon="◫"
          title="No matching projects"
          description="Try another search query or ownership filter."
        />
      ) : (
        <Table
          label="Projects list"
          columns={[
            { key: "title", label: "Deliverable" },
            { key: "client", label: "Client" },
            { key: "owner", label: "Owner" },
            { key: "status", label: "Status" },
            { key: "due", label: "Due", align: "right" },
          ]}
        >
          {rows.map((p) => (
            <TableRow key={p.id}>
              <td>
                <p className="ds-tr-primary">{p.title}</p>
                <p className="ds-tr-secondary">
                  <span className="font-mono">{p.id}</span> · {p.brand} · {p.type}
                </p>
              </td>
              <td>
                <a href={`#/clients/${p.clientId}`} className="t-sm">
                  {clientName(p.clientId)}
                </a>
              </td>
              <td className="t-sm muted">{p.owner}</td>
              <td>
                <StatusTag status={p.status} label={p.statusLabel} />
              </td>
              <td className="font-mono t-xs" style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                {p.dueLabel}
              </td>
            </TableRow>
          ))}
        </Table>
      )}
    </>
  );
}

export function ClientsPage() {
  return (
    <>
      <header className="page-header">
        <div>
          <p className="t-label">App · 2 of 5</p>
          <h1 className="t-display">Clients</h1>
          <p className="page-subtitle">Open any account to pull Projects, Finance, Hiring, Sales, and the latest quote.</p>
        </div>
      </header>

      <div className="grid-3">
        {CLIENTS.map((c) => {
          const accent =
            c.health === "overdue" ? "danger" : c.health === "attention" ? "us" : "success";
          return (
            <Card
              key={c.id}
              accent={accent}
              title={c.name}
              subtitle={`${c.contactName} · ${c.contactRole}`}
              action={<StatusTag status={c.health === "on_track" ? "on_track" : c.health === "overdue" ? "overdue" : "waiting_us"} label={c.nextCall.split(" ")[0]} />}
              footer={
                <>
                  <span className="t-xs faint">{c.brands.join(", ")}</span>
                  <Button as="a" href={`#/clients/${c.id}`} size="sm" variant="primary">
                    Call brief →
                  </Button>
                </>
              }
            >
              <p className="t-xs faint">Last said ({c.lastMessage.channel}, {c.lastMessage.time})</p>
              <p className="t-sm muted" style={{ fontStyle: "italic" }}>
                “{c.lastMessage.quote}”
              </p>
            </Card>
          );
        })}
      </div>
    </>
  );
}

export function FinancePage() {
  return (
    <>
      <header className="page-header">
        <div>
          <p className="t-label">App · 3 of 5</p>
          <h1 className="t-display">Finance</h1>
          <p className="page-subtitle">Invoices, overdue milestones, and client PO blockers.</p>
        </div>
      </header>

      <Table
        label="Finance invoices"
        columns={[
          { key: "invoice", label: "Invoice" },
          { key: "client", label: "Client" },
          { key: "amount", label: "Amount", align: "right" },
          { key: "status", label: "Ownership" },
          { key: "due", label: "Due", align: "right" },
        ]}
      >
        {FINANCE.map((f) => (
          <TableRow key={f.id}>
            <td>
              <p className="ds-tr-primary">{f.title}</p>
              <p className="ds-tr-secondary">
                <span className="font-mono">{f.id}</span> · {f.note}
              </p>
            </td>
            <td>
              <a href={`#/clients/${f.clientId}`}>{clientName(f.clientId)}</a>
            </td>
            <td className="font-mono" style={{ textAlign: "right", fontWeight: 500 }}>
              {f.amount}
            </td>
            <td>
              <StatusTag status={f.status} label={f.statusLabel} />
            </td>
            <td className="font-mono t-xs" style={{ textAlign: "right", whiteSpace: "nowrap" }}>
              {f.dueLabel}
            </td>
          </TableRow>
        ))}
      </Table>
    </>
  );
}

export function HiringPage() {
  return (
    <>
      <header className="page-header">
        <div>
          <p className="t-label">App · 4 of 5</p>
          <h1 className="t-display">Hiring</h1>
          <p className="page-subtitle">Freelance shoot roles and full-time openings linked to active work.</p>
        </div>
      </header>

      <Table
        label="Hiring pipeline"
        columns={[
          { key: "role", label: "Role" },
          { key: "linked", label: "Account" },
          { key: "owner", label: "Owner" },
          { key: "status", label: "Status" },
          { key: "due", label: "Timing", align: "right" },
        ]}
      >
        {HIRING.map((h) => (
          <TableRow key={h.id}>
            <td>
              <p className="ds-tr-primary">{h.title}</p>
              <p className="ds-tr-secondary">
                <span className="font-mono">{h.id}</span> · {h.stage}
              </p>
            </td>
            <td>
              {h.clientId ? (
                <a href={`#/clients/${h.clientId}`}>{clientName(h.clientId)}</a>
              ) : (
                <span className="faint">Studio internal</span>
              )}
            </td>
            <td className="muted">{h.owner}</td>
            <td>
              <StatusTag status={h.status} label={h.statusLabel} />
            </td>
            <td className="font-mono t-xs" style={{ textAlign: "right", whiteSpace: "nowrap" }}>
              {h.dueLabel}
            </td>
          </TableRow>
        ))}
      </Table>
    </>
  );
}

export function SalesPage() {
  return (
    <>
      <header className="page-header">
        <div>
          <p className="t-label">App · 5 of 5</p>
          <h1 className="t-display">Sales</h1>
          <p className="page-subtitle">Open renewals, add-ons, and proposals awaiting client sign-off.</p>
        </div>
      </header>

      <Table
        label="Sales pipeline"
        columns={[
          { key: "deal", label: "Proposal" },
          { key: "client", label: "Client" },
          { key: "value", label: "Value", align: "right" },
          { key: "status", label: "Ownership" },
          { key: "due", label: "Next step", align: "right" },
        ]}
      >
        {SALES.map((s) => (
          <TableRow key={s.id}>
            <td>
              <p className="ds-tr-primary">{s.title}</p>
              <p className="ds-tr-secondary">
                <span className="font-mono">{s.id}</span> · {s.note}
              </p>
            </td>
            <td>
              <a href={`#/clients/${s.clientId}`}>{clientName(s.clientId)}</a>
            </td>
            <td className="font-mono" style={{ textAlign: "right", fontWeight: 500 }}>
              {s.value}
            </td>
            <td>
              <StatusTag status={s.status} label={s.statusLabel} />
            </td>
            <td className="font-mono t-xs" style={{ textAlign: "right", whiteSpace: "nowrap" }}>
              {s.dueLabel}
            </td>
          </TableRow>
        ))}
      </Table>
    </>
  );
}
