import { useState } from "react";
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

const COLOR_TOKENS = [
  { name: "Page", varName: "--page", note: "App canvas" },
  { name: "Surface", varName: "--surface", note: "Cards & sidebar" },
  { name: "Muted Surface", varName: "--surface-muted", note: "Table header & pills" },
  { name: "Rule", varName: "--rule", note: "Hairline borders" },
  { name: "Ink", varName: "--ink", note: "Primary text" },
  { name: "Soft Ink", varName: "--ink-soft", note: "Secondary copy" },
  { name: "Waiting on us", varName: "--us", note: "Action owed by studio" },
  { name: "Waiting on client", varName: "--client", note: "Blocked on client" },
  { name: "Overdue / Blocked", varName: "--danger", note: "Immediate attention" },
  { name: "Paid / Done", varName: "--success", note: "Cleared & complete" },
];

const SPACING = [
  { token: "--s1", px: "4px", width: 12 },
  { token: "--s2", px: "8px", width: 24 },
  { token: "--s3", px: "12px", width: 36 },
  { token: "--s4", px: "16px", width: 48 },
  { token: "--s5", px: "24px", width: 72 },
  { token: "--s6", px: "32px", width: 96 },
  { token: "--s7", px: "48px", width: 144 },
];

export default function DesignSystemPage() {
  const [demoTab, setDemoTab] = useState("all");
  const [demoName, setDemoName] = useState("");

  return (
    <>
      <header className="page-header">
        <div>
          <p className="t-label">System Foundation</p>
          <h1 className="t-display">Design System</h1>
          <p className="page-subtitle">
            One token set and 8 core components power Home, Client Call Prep, and all five studio apps.
          </p>
        </div>
        <StatusTag status="on_track" label="Light & Dark ready" />
      </header>

      <section>
        <h2 className="t-h2" style={{ marginBottom: "var(--s3)" }}>
          1. Colour tokens
        </h2>
        <div className="swatch-grid">
          {COLOR_TOKENS.map((c) => (
            <div key={c.varName} className="swatch">
              <div className="swatch-chip" style={{ background: `var(${c.varName})` }} />
              <div className="swatch-info">
                <p style={{ fontWeight: 600 }}>{c.name}</p>
                <p className="font-mono faint">{c.varName}</p>
                <p className="muted" style={{ marginTop: 2 }}>
                  {c.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="t-h2" style={{ marginBottom: "var(--s3)" }}>
          2. Type scale
        </h2>
        <Card>
          <div className="type-row">
            <span className="font-mono t-xs faint">Display · 36–46px serif</span>
            <p className="t-display">Five apps, one calm home</p>
          </div>
          <div className="type-row">
            <span className="font-mono t-xs faint">H1 · 32px serif</span>
            <p className="t-h1">Sunrise Foods — Call Brief</p>
          </div>
          <div className="type-row">
            <span className="font-mono t-xs faint">H2 · 25px serif</span>
            <p className="t-h2">Waiting on the client</p>
          </div>
          <div className="type-row">
            <span className="font-mono t-xs faint">H3 · 18px sans</span>
            <p className="t-h3">Invoice INV-2041 needs GST split</p>
          </div>
          <div className="type-row">
            <span className="font-mono t-xs faint">Body · 16px sans</span>
            <p className="t-body">
              Consistent typography keeps Projects, Finance, Hiring, and Sales unmistakably one product.
            </p>
          </div>
          <div className="type-row">
            <span className="font-mono t-xs faint">Mono · 14.5px tabular</span>
            <p className="font-mono t-sm">INV-2041 · ₹2,25,000 · 2026-11-20</p>
          </div>
        </Card>
      </section>

      <section>
        <h2 className="t-h2" style={{ marginBottom: "var(--s3)" }}>
          3. Spacing scale
        </h2>
        <Card>
          {SPACING.map((s) => (
            <div key={s.token} className="spacing-row">
              <span className="font-mono t-xs">{s.token}</span>
              <span className="font-mono t-xs faint">{s.px}</span>
              <div className="spacing-bar" style={{ width: `${s.width}px` }} />
            </div>
          ))}
        </Card>
      </section>

      <section style={{ display: "flex", flexDirection: "column", gap: "var(--s4)" }}>
        <h2 className="t-h2">4. Core components (8 primitives)</h2>

        <div className="grid-2">
          <Card title="1. Button" subtitle="src/components/ui/Button.jsx">
            <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--s2)" }}>
              <Button variant="primary">Primary action</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
              <Button size="sm">Small</Button>
              <Button disabled>Disabled</Button>
            </div>
          </Card>

          <Card title="2. StatusTag" subtitle="src/components/ui/StatusTag.jsx">
            <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--s2)" }}>
              <StatusTag status="waiting_us" />
              <StatusTag status="waiting_client" />
              <StatusTag status="overdue" />
              <StatusTag status="blocked" />
              <StatusTag status="on_track" />
              <StatusTag status="paid" />
              <StatusTag status="neutral" label="Draft" />
            </div>
          </Card>
        </div>

        <Card title="3. Input" subtitle="src/components/ui/Input.jsx">
          <div className="grid-3">
            <Input
              id="ds-demo-text"
              label="Client contact"
              placeholder="e.g. Ananya Rao"
              hint="Shown on the call prep screen."
              value={demoName}
              onChange={(e) => setDemoName(e.target.value)}
            />
            <Input id="ds-demo-select" as="select" label="App module" defaultValue="projects">
              <option value="projects">Projects</option>
              <option value="clients">Clients</option>
              <option value="finance">Finance</option>
              <option value="hiring">Hiring</option>
              <option value="sales">Sales</option>
            </Input>
            <Input
              id="ds-demo-error"
              label="Invoice PO number"
              placeholder="PO-XXXX"
              error="PO number is required before dispatch."
            />
          </div>
        </Card>

        <div className="grid-2">
          <Card
            title="4. Card (Waiting on us)"
            subtitle="Accent stripe communicates ownership instantly"
            accent="us"
            footer={
              <>
                <span className="t-xs faint">Owner: Riya Menon</span>
                <Button size="sm" variant="primary">
                  Open item
                </Button>
              </>
            }
          >
            <p className="t-sm muted">
              Send revised GST invoice PDF so Sunrise Foods finance can settle before Friday.
            </p>
          </Card>

          <Card
            title="Card (Waiting on client)"
            subtitle="Blue accent distinguishes external blockers"
            accent="client"
            footer={
              <>
                <span className="t-xs faint">Requested 18 Nov</span>
                <StatusTag status="waiting_client" />
              </>
            }
          >
            <p className="t-sm muted">
              Awaiting final sign-off on Diwali reel captions and Q1 retainer renewal scope.
            </p>
          </Card>
        </div>

        <Card title="5. Tabs" subtitle="src/components/ui/Tabs.jsx">
          <Tabs
            active={demoTab}
            onChange={setDemoTab}
            tabs={[
              { id: "all", label: "All items", count: 12 },
              { id: "us", label: "Waiting on us", count: 7 },
              { id: "client", label: "Waiting on client", count: 5 },
            ]}
          />
          <p className="t-xs faint">Active tab id: <code className="font-mono">{demoTab}</code></p>
        </Card>

        <Card title="6. TableRow" subtitle="src/components/ui/TableRow.jsx">
          <Table
            label="Sample table"
            columns={[
              { key: "item", label: "Item" },
              { key: "app", label: "App" },
              { key: "status", label: "Ownership" },
              { key: "due", label: "Due", align: "right" },
            ]}
          >
            <TableRow>
              <td>
                <p className="ds-tr-primary">Send GST split for INV-2041</p>
                <p className="ds-tr-secondary">Sunrise Foods · ₹2,25,000</p>
              </td>
              <td>Finance</td>
              <td>
                <StatusTag status="waiting_us" />
              </td>
              <td className="font-mono t-xs" style={{ textAlign: "right" }}>
                18 Nov
              </td>
            </TableRow>
            <TableRow>
              <td>
                <p className="ds-tr-primary">Sign off Sunrise Oats captions</p>
                <p className="ds-tr-secondary">PRJ-104 · Caption Copy</p>
              </td>
              <td>Projects</td>
              <td>
                <StatusTag status="waiting_client" />
              </td>
              <td className="font-mono t-xs" style={{ textAlign: "right" }}>
                17 Nov
              </td>
            </TableRow>
          </Table>
        </Card>

        <div className="grid-2">
          <Card title="7. Alert" subtitle="src/components/ui/Alert.jsx">
            <Alert
              variant="warn"
              title="Call in 10 minutes — Sunrise Foods"
              description="Review Ananya's last email and invoice INV-2041 before joining."
              action={<Button size="sm">Open brief</Button>}
            />
            <Alert
              variant="client"
              title="Waiting on client"
              description="4 approvals are pending outside our team."
            />
            <Alert
              variant="danger"
              title="Overdue blocker"
              description="Bloom Men shoot permit is 4 days late."
            />
          </Card>

          <Card title="8. EmptyState" subtitle="src/components/ui/EmptyState.jsx">
            <EmptyState
              icon="◫"
              title="Nothing waiting here"
              description="When an app module is clear or hidden for your role, EmptyState keeps the screen calm and actionable."
              action={<Button size="sm">Reset filters</Button>}
            />
          </Card>
        </div>
      </section>
    </>
  );
}
