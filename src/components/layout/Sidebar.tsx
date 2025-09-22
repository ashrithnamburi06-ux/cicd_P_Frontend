import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Users, 
  TrendingUp, 
  Calendar, 
  MessageSquare, 
  Settings,
  Building2
} from "lucide-react";

interface SidebarProps {
  activeSection: string;
  onSectionChange: (s: string) => void;
}

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  const entries = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "customers", label: "Customers", icon: Users },
    { id: "sales", label: "Sales", icon: TrendingUp },
    { id: "calendar", label: "Calendar", icon: Calendar },
    { id: "messages", label: "Messages", icon: MessageSquare },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <aside className="w-72 p-6 hidden lg:block">
      <div className="sidebar-sticky card-glass p-4">
        <div className="mb-6 flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center font-extrabold text-white">CF</div>
          <div>
            <div className="font-bold">ConnectFlow</div>
            <div className="text-xs text-slate-400">CRM • Beta</div>
          </div>
        </div>

        <nav className="space-y-2">
          {entries.map((e) => {
            const Icon = e.icon;
            const active = activeSection === e.id;
            return (
              <button
                key={e.id}
                onClick={() => onSectionChange(e.id)}
                className={cn(
                  "w-full text-left flex items-center gap-3 px-3 py-2 rounded-md transition-all",
                  active ? "bg-gradient-to-r from-violet-700/30 to-cyan-600/20 ring-1 ring-inset ring-violet-500/20" : "hover:bg-white/3"
                )}
              >
                <Icon className={cn("w-5 h-5", active ? "text-white" : "text-slate-300")} />
                <span className={cn("font-medium text-sm", active ? "text-white" : "text-slate-300")}>{e.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-6 border-t border-white/4 pt-4 text-xs text-slate-400">
          <div className="mb-2">Workspace</div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-orange-400/80"></div>
            <div>Marketing</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;