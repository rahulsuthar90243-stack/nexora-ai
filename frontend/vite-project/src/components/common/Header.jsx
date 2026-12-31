
import { useLocation } from "react-router";
import {
  Search,
  Bell,
  ChevronDown,
} from "lucide-react";

const pageTitles = {
  "/dashboard": "Dashboard",
  "/agents": "AI Agents",
  "/chat": "AI Chat",
  "/workflows": "Workflows",
  "/mcp": "MCP Integrations",
  "/knowledge": "Knowledge Base",
  "/approvals": "Approvals",
  "/settings": "Settings",
};

function Header() {
  const location = useLocation();

  const pageTitle = pageTitles[location.pathname] || "NEXORA AI";

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-800 bg-slate-950 px-6 text-white">

      {/* Page Title */}
      <div>
        <h2 className="text-lg font-semibold">{pageTitle}</h2>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">

        {/* Workspace */}
        <button className="flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm hover:bg-slate-800">
          My Workspace
          <ChevronDown size={16} />
        </button>

        {/* Search */}
        <button className="text-slate-400 hover:text-white">
          <Search size={20} />
        </button>

        {/* Notifications */}
        <button className="relative text-slate-400 hover:text-white">
          <Bell size={20} />
          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-violet-500" />
        </button>

        {/* Profile */}
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-600 font-semibold">
          R
        </div>

      </div>
    </header>
  );
}

export default Header;
