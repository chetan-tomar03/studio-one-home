import { useState } from "react";
import { APP_META, TODAY_LABEL } from "../data/studioData.js";
import {
  Alert,
  Button,
  Card,
  EmptyState,
  StatusTag,
  Tabs,
} from "../components/ui/index.js";

function AttentionCard({ item }) {
  const accent = item.waitingOn === "client" ? "client" : item.urgent ? "danger" : "us";
  return (
    <Card
      compact
      accent={accent}
      footer={
        <>
          <span className="t-xs faint">
            {item.owner} · {item.dueLabel}
          </span>
          {item.clientId ? (
            <Button as="a" href={`#/clients/${item.clientId}`} size="sm" variant="ghost">
              Call brief →
            </Button>
          ) : (
            <Button as="a" href={`#/${item.app}`} size="sm" variant="ghost">
              Open {item.appLabel} →
            </Button>
          )}
        </>
      }
    >
      <div className="item-meta-row">
        <span className="item-app-pill">
          {item.appLabel} · {item.clientName}
        </span>
        <StatusTag status={item.status} label={item.statusLabel} />
      </div>
      <p className="ds-tr-primary">{item.title}</p>
      <p className="t-sm muted">{item.note}</p>
    </Card>
  );
}

export default function HomePage({ role, items }) {
  const [filter, setFilter] = useState("all");
  const accessibleApps = APP_META.filter((a) => role.apps.includes(a.id));

  const effectiveFilter =
    filter !== "all" && filter !== "us" && filter !== "client" && !role.apps.includes(filter)
      ? "all"
      : filter;

  const filtered = items.filter((i) => {
    if (effectiveFilter === "all") return true;
    if (effectiveFilter === "us") return i.waitingOn === "us";
    if (effectiveFilter === "client") return i.waitingOn === "client";
    return i.app === effectiveFilter;
  });

  const waitingUs = filtered.filter((i) => i.waitingOn === "us");
  const waitingClient = filtered.filter((i) => i.waitingOn === "client");
  const totalUs = items.filter((i) => i.waitingOn === "us").length;
  const totalClient = items.filter((i) => i.waitingOn === "client").length;
  const totalUrgent = items.filter((i) => i.urgent).length;

  const tabs = [
    { id: "all", label: "All attention", count: items.length },
    { id: "us", label: "Waiting on us", count: totalUs },
    { id: "client", label: "Waiting on client", count: totalClient },
    ...accessibleApps.map((app) => ({
      id: app.id,
      label: app.label,
      count: items.filter((i) => i.app === app.id).length,
    })),
  ];

  return (
    <>
      <header className="page-header">
        <div>
          <p className="t-label">{TODAY_LABEL}</p>
          <h1 className="t-display">{role.greeting}</h1>
          <p className="page-subtitle">
            {role.apps.length === 5
              ? "Everything that needs attention today across Projects, Clients, Finance, Hiring, and Sales."
              : "Focused view showing only your assigned apps: Projects and Clients."}
          </p>
        </div>
        <Button as="a" href="#/clients/sunrise-foods" variant="primary">
          Open 10:30 AM call brief
        </Button>
      </header>

      <Alert
        variant="warn"
        title="Call in 10 minutes — Sunrise Foods (10:30 AM)"
        description="Last message from Ananya: hold the final chai export until Monday's pack shot, and re-send INV-2041 with the GST split."
        action={
          <Button as="a" href="#/clients/sunrise-foods" size="sm">
            Before the call →
          </Button>
        }
      />

      <section className="grid-4" aria-label="Attention summary">
        <Card compact accent="us">
          <span className="t-label">Waiting on us</span>
          <p className="metric-value metric-us">{totalUs}</p>
          <span className="t-xs faint">Actions our team owes next</span>
        </Card>
        <Card compact accent="client">
          <span className="t-label">Waiting on client</span>
          <p className="metric-value metric-client">{totalClient}</p>
          <span className="t-xs faint">Approvals, POs & replies</span>
        </Card>
        <Card compact accent="danger">
          <span className="t-label">Urgent / Overdue</span>
          <p className="metric-value metric-danger">{totalUrgent}</p>
          <span className="t-xs faint">Needs action today</span>
        </Card>
        <Card compact>
          <span className="t-label">Active apps</span>
          <p className="metric-value">
            {role.apps.length} <span className="t-body faint">/ 5</span>
          </p>
          <span className="t-xs faint">{role.shortLabel} workspace</span>
        </Card>
      </section>

      <Tabs
        label="Filter attention queue"
        tabs={tabs}
        active={effectiveFilter}
        onChange={setFilter}
      />

      {filtered.length === 0 ? (
        <EmptyState
          icon="✓"
          title="Nothing waiting in this filter"
          description="All items in this slice are clear right now."
          action={
            <Button size="sm" onClick={() => setFilter("all")}>
              Show all attention
            </Button>
          }
        />
      ) : (
        <section className="grid-2" aria-label="Attention items split by owner">
          <div className="split-col">
            <div className="split-header split-header--us">
              <div>
                <h2 className="t-h2">Waiting on us</h2>
                <p className="t-xs muted">Our team has the next move</p>
              </div>
              <StatusTag status="waiting_us" label={`${waitingUs.length} items`} />
            </div>
            {waitingUs.length === 0 ? (
              <EmptyState
                icon="✓"
                title="Clear on our side"
                description="No pending studio actions in this view."
              />
            ) : (
              waitingUs.map((item) => <AttentionCard key={item.id} item={item} />)
            )}
          </div>

          <div className="split-col">
            <div className="split-header split-header--client">
              <div>
                <h2 className="t-h2">Waiting on the client</h2>
                <p className="t-xs muted">Blocked until they reply, sign off, or pay</p>
              </div>
              <StatusTag status="waiting_client" label={`${waitingClient.length} items`} />
            </div>
            {waitingClient.length === 0 ? (
              <EmptyState
                icon="○"
                title="Nothing waiting externally"
                description="No client approvals or POs pending in this view."
              />
            ) : (
              waitingClient.map((item) => <AttentionCard key={item.id} item={item} />)
            )}
          </div>
        </section>
      )}
    </>
  );
}
