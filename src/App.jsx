import { useEffect, useState } from "react";
import { ROLES, buildAttentionItems } from "./data/studioData.js";
import AppShell from "./components/AppShell.jsx";
import HomePage from "./pages/HomePage.jsx";
import ClientCallPage from "./pages/ClientCallPage.jsx";
import DesignSystemPage from "./pages/DesignSystemPage.jsx";
import {
  ClientsPage,
  FinancePage,
  HiringPage,
  ProjectsPage,
  SalesPage,
} from "./pages/ModulePages.jsx";
import { Button, EmptyState } from "./components/ui/index.js";

function parseHash() {
  const raw = window.location.hash.replace(/^#\/?/, "");
  const [segment, param] = raw.split("/");
  if (!segment) return { page: "home" };
  if (segment === "design-system") return { page: "design-system" };
  if (segment === "clients" && param) return { page: "client-call", clientId: param };
  if (["projects", "clients", "finance", "hiring", "sales"].includes(segment)) {
    return { page: segment };
  }
  return { page: "home" };
}

export default function App() {
  const [route, setRoute] = useState(parseHash);
  const [roleId, setRoleId] = useState("producer");

  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const role = ROLES[roleId];
  const attentionItems = buildAttentionItems(role.apps);

  const isRestricted =
    ["projects", "clients", "finance", "hiring", "sales"].includes(route.page) &&
    !role.apps.includes(route.page);

  const renderPage = () => {
    if (isRestricted) {
      return (
        <EmptyState
          icon="⊘"
          title="Not included in your workspace"
          description={`${role.shortLabel} (${role.name}) only uses ${role.apps.join(" & ")}. Switch to Producer (5) in the sidebar to preview all five studio apps.`}
          action={
            <div style={{ display: "flex", gap: "var(--s2)", justifyContent: "center", flexWrap: "wrap" }}>
              <Button as="a" href="#/" variant="primary" size="sm">
                Go to Home
              </Button>
              <Button size="sm" onClick={() => setRoleId("producer")}>
                Switch to Producer (5)
              </Button>
            </div>
          }
        />
      );
    }

    switch (route.page) {
      case "home":
        return <HomePage role={role} items={attentionItems} />;
      case "client-call":
        return <ClientCallPage clientId={route.clientId} role={role} />;
      case "design-system":
        return <DesignSystemPage />;
      case "projects":
        return <ProjectsPage />;
      case "clients":
        return <ClientsPage />;
      case "finance":
        return <FinancePage />;
      case "hiring":
        return <HiringPage />;
      case "sales":
        return <SalesPage />;
      default:
        return <HomePage role={role} items={attentionItems} />;
    }
  };

  return (
    <AppShell
      route={route}
      role={role}
      onRoleChange={setRoleId}
      attentionCount={attentionItems.length}
    >
      {renderPage()}
    </AppShell>
  );
}
