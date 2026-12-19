import { useState } from "react";
import {
  CLIENTS,
  FINANCE,
  HIRING,
  PROJECTS,
  SALES,
  getClientById,
} from "../data/studioData.js";
import {
  Alert,
  Button,
  Card,
  EmptyState,
  Input,
  StatusTag,
  Table,
  TableRow,
  Tabs,
} from "../components/ui/index.js";

export default function ClientCallPage({ clientId, role }) {
  const client = getClientById(clientId);
  const [tab, setTab] = useState("overview");

  const canSeeFinance = role.apps.includes("finance");
  const canSeeHiring = role.apps.includes("hiring");
  const canSeeSales = role.apps.includes("sales");

  const clientProjects = PROJECTS.filter((p) => p.clientId === client.id);
  const clientFinance = canSeeFinance ? FINANCE.filter((f) => f.clientId === client.id) : [];
  const clientHiring = canSeeHiring ? HIRING.filter((h) => h.clientId === client.id) : [];
  const clientSales = canSeeSales ? SALES.filter((s) => s.clientId === client.id) : [];

  const unified = [
    ...clientProjects.map((p) => ({
      id: p.id,
      app: "Projects",
      title: p.title,
      detail: `${p.brand} · ${p.type} · ${p.owner}`,
      due: p.dueLabel,
      status: p.status,
      statusLabel: p.statusLabel,
      waitingOn: p.waitingOn,
      note: p.note,
    })),
    ...clientFinance.map((f) => ({
      id: f.id,
      app: "Finance",
      title: `${f.title} — ${f.amount}`,
      detail: `Invoice · ${f.owner}`,
      due: f.dueLabel,
      status: f.status,
      statusLabel: f.statusLabel,
      waitingOn: f.waitingOn,
      note: f.note,
    })),
    ...clientSales.map((s) => ({
      id: s.id,
      app: "Sales",
      title: `${s.title} — ${s.value}`,
      detail: `Proposal · ${s.owner}`,
      due: s.dueLabel,
      status: s.status,
      statusLabel: s.statusLabel,
      waitingOn: s.waitingOn,
      note: s.note,
    })),
    ...clientHiring.map((h) => ({
      id: h.id,
      app: "Hiring",
      title: h.title,
      detail: `${h.stage} · ${h.owner}`,
      due: h.dueLabel,
      status: h.status,
      statusLabel: h.statusLabel,
      waitingOn: h.waitingOn,
      note: h.note,
    })),
  ];

  const waitingUs = unified.filter((i) => i.waitingOn === "us");
  const waitingClient = unified.filter((i) => i.waitingOn === "client");

  const tabs = [
    { id: "overview", label: "All across apps", count: unified.length },
    { id: "projects", label: "Projects", count: clientProjects.length },
    ...(canSeeFinance ? [{ id: "finance", label: "Finance", count: clientFinance.length }] : []),
    ...(canSeeSales ? [{ id: "sales", label: "Sales", count: clientSales.length }] : []),
    ...(canSeeHiring ? [{ id: "hiring", label: "Hiring", count: clientHiring.length }] : []),
    { id: "timeline", label: "Timeline", count: client.timeline.length },
  ];

  const activeTab = tabs.some((t) => t.id === tab) ? tab : "overview";

  const visibleRows = (() => {
    if (activeTab === "overview") return unified;
    return unified.filter((i) => i.app.toLowerCase() === activeTab);
  })();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--s4)" }}>
      {/* COMPACT HEADER — keeps quote + ownership split visible WITHOUT scrolling */}
      <header className="call-hero">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "var(--s2)", flexWrap: "wrap" }}>
            <StatusTag status="waiting_us" label={client.nextCall} />
            <span className="t-xs faint">
              {client.brands.join(" · ")} · AM: {client.accountManager}
              {canSeeFinance ? ` · ${client.retainer}` : ""}
            </span>
          </div>
          <h1 className="t-h1" style={{ marginTop: "var(--s2)" }}>
            {client.name}
          </h1>
          <p className="t-xs muted" style={{ marginTop: 2 }}>
            Call with <strong>{client.contactName}</strong> ({client.contactRole}) ·{" "}
            <span className="font-mono">{client.contactEmail}</span>
          </p>
        </div>

        <div style={{ width: 220, maxWidth: "100%" }}>
          <Input
            id="client-switcher"
            as="select"
            label="Switch client"
            value={client.id}
            onChange={(e) => {
              window.location.hash = `#/clients/${e.target.value}`;
            }}
          >
            {CLIENTS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </Input>
        </div>
      </header>

      {/* LAST THING THE CLIENT SAID — guaranteed ABOVE THE FOLD without scrolling */}
      <Card
        compact
        accent="client"
        title="Last thing the client said"
        subtitle={`${client.lastMessage.author} (${client.lastMessage.role}) · ${client.lastMessage.time} · via ${client.lastMessage.channel}`}
        action={<StatusTag status="client" label={client.lastMessage.channel} showDot={false} />}
      >
        <blockquote className="quote-block" style={{ margin: 0 }}>
          “{client.lastMessage.quote}”
        </blockquote>
        <p className="t-xs muted">
          <strong>Agenda:</strong> {client.callAgenda}
        </p>
      </Card>

      {/* IMMEDIATE WAITING ON US vs WAITING ON CLIENT SPLIT — visible ABOVE THE FOLD */}
      <section className="grid-2" aria-label="Ownership split before call">
        <Card
          compact
          accent="us"
          title={`Waiting on us (${waitingUs.length})`}
          subtitle="Bring answers for these onto the call"
        >
          {waitingUs.length === 0 ? (
            <p className="t-sm muted">Nothing pending on our side.</p>
          ) : (
            <ul style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 6 }}>
              {waitingUs.map((item) => (
                <li key={item.id} className="t-sm">
                  <strong>[{item.app}]</strong> {item.title}{" "}
                  <span className="t-xs faint" style={{ whiteSpace: "nowrap" }}>({item.due})</span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card
          compact
          accent="client"
          title={`Waiting on ${client.name} (${waitingClient.length})`}
          subtitle="Ask for these sign-offs before wrapping up"
        >
          {waitingClient.length === 0 ? (
            <p className="t-sm muted">Nothing pending from the client.</p>
          ) : (
            <ul style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 6 }}>
              {waitingClient.map((item) => (
                <li key={item.id} className="t-sm">
                  <strong>[{item.app}]</strong> {item.title}{" "}
                  <span className="t-xs faint" style={{ whiteSpace: "nowrap" }}>({item.due})</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </section>

      {!canSeeFinance && (
        <Alert
          variant="info"
          title="Editor workspace view"
          description="Finance, Sales, and Hiring tabs are hidden for your role. Switch to Producer (5) in the sidebar to see the full executive call brief."
        />
      )}

      {/* UNIFIED CROSS-APP DETAILS */}
      <section style={{ display: "flex", flexDirection: "column", gap: "var(--s3)" }}>
        <Tabs label="Client records across apps" tabs={tabs} active={activeTab} onChange={setTab} />

        {activeTab === "timeline" ? (
          <Card>
            {client.timeline
              .filter((t) => role.apps.includes(t.app))
              .map((entry) => (
                <div
                  key={entry.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: "var(--s3)",
                    padding: "var(--s2) 0",
                    borderBottom: "1px solid var(--rule)",
                  }}
                >
                  <div>
                    <p className="t-sm">
                      <span className="item-app-pill" style={{ marginRight: 8 }}>
                        {entry.app}
                      </span>
                      {entry.text}
                    </p>
                    <p className="t-xs faint" style={{ marginTop: 2 }}>
                      {entry.date}
                    </p>
                  </div>
                  {entry.waitingOn !== "none" && (
                    <StatusTag
                      status={entry.waitingOn === "client" ? "waiting_client" : "waiting_us"}
                    />
                  )}
                </div>
              ))}
          </Card>
        ) : visibleRows.length === 0 ? (
          <EmptyState
            icon="○"
            title={`No ${activeTab} items for ${client.name}`}
            description="Switch tabs above to inspect active records from other apps."
          />
        ) : (
          <Table
            label={`${client.name} records`}
            columns={[
              { key: "item", label: "Item" },
              { key: "app", label: "App" },
              { key: "status", label: "Ownership" },
              { key: "due", label: "Timing", align: "right" },
            ]}
          >
            {visibleRows.map((row) => (
              <TableRow key={row.id}>
                <td>
                  <p className="ds-tr-primary">{row.title}</p>
                  <p className="ds-tr-secondary">
                    <span className="font-mono">{row.id}</span> · {row.detail}
                  </p>
                </td>
                <td>
                  <span className="item-app-pill">{row.app}</span>
                </td>
                <td>
                  <StatusTag status={row.status} label={row.statusLabel} />
                </td>
                <td className="font-mono t-xs" style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                  {row.due}
                </td>
              </TableRow>
            ))}
          </Table>
        )}
      </section>

      <div style={{ display: "flex", gap: "var(--s2)", flexWrap: "wrap" }}>
        <Button as="a" href="#/" variant="secondary" size="sm">
          ← Back to Home
        </Button>
        <Button as="a" href="#/design-system" variant="ghost" size="sm">
          Inspect Design System
        </Button>
      </div>
    </div>
  );
}
