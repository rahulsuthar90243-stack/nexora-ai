
import { NavLink } from "react-router";
import {
  LayoutDashboard,
  Bot,
  MessageSquare,
  Workflow,
  Plug,
  Database,
  ShieldCheck,
  Settings,
  Sparkles,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "AI Agents", path: "/agents", icon: Bot },
  { name: "AI Chat", path: "/chat", icon: MessageSquare },
  { name: "Workflows", path: "/workflows", icon: Workflow },
  { name: "MCP Integrations", path: "/mcp", icon: Plug },
  { name: "Knowledge Base", path: "/knowledge", icon: Database },
  { name: "Approvals", path: "/approvals", icon: ShieldCheck },
];

function Sidebar() {
  return (
    <aside className="flex h-screen w-64 flex-col border-r border-slate-800 bg-slate-950 p-4 text-white">

      {/* Logo */}
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600">
          <Sparkles size={22} />
        </div>
        <h1 className="text-xl font-bold tracking-wide">
          NEXORA AI
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Workspace
        </p>

        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
                  isActive
                    ? "bg-violet-600 text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Settings */}
      <NavLink
        to="/settings"
        className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-400 hover:bg-slate-800 hover:text-white"
      >
        <Settings size={19} />
        Settings
      </NavLink>

      {/* User Profile */}
      <div className="mt-4 border-t border-slate-800 pt-4">
        <div className="flex items-center gap-3 px-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-700 font-semibold">
            R
          </div>
          <div>
            <p className="text-sm font-medium">Rahul</p>
            <p className="text-xs text-slate-500">Workspace Owner</p>
          </div>
        </div>
      </div>

    </aside>
  );
}

export default Sidebar;
