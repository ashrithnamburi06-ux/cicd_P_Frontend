import { useState } from "react";
import { Sidebar } from "./layout/Sidebar";
import Dashboard from "../pages/Dashboard";
import { CustomerManagement } from "./customers/CustomerManagement";

export function CRMApp() {
  const [activeSection, setActiveSection] = useState("dashboard");

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return <Dashboard />;
      case "customers":
        return <CustomerManagement />;
      case "sales":
        return <div className="p-8">Sales (coming soon)</div>;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen flex bg-[radial-gradient(ellipse_at_top_left,_var(--accent-1)_20%,_transparent_20%)]">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      <main className="flex-1 overflow-auto p-8">
        <header className="mb-8 flex items-center justify-between gap-4">
          <div>
            <h2 className="h-wow">ConnectFlow — <span className="text-sm font-medium text-slate-300 align-middle">Modern CRM</span></h2>
            <p className="text-sm text-slate-400 mt-1">Beautiful, fast and focused — a refreshed theme with glassy cards and energetic accents.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="btn-accent">New Lead</button>
            <div className="bg-card card-glass px-4 py-2 rounded-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center font-bold">CF</div>
              <div className="text-sm">
                <div className="font-semibold">Hello, Admin</div>
                <div className="text-xs text-slate-400">Last sign in 2 days ago</div>
              </div>
            </div>
          </div>
        </header>

        <section>{renderContent()}</section>
      </main>
    </div>
  );
}

export default CRMApp;