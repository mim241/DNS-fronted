import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Globe,
  List,
  Search,
  ShieldCheck,
  FileText,
  Server
} from "lucide-react";

const menu = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Domains", path: "/domains", icon: Globe },
  { name: "DNS Records", path: "/records", icon: List },
  { name: "DNS Lookup", path: "/lookup", icon: Search },
  { name: "DNSSEC", path: "/dnssec", icon: ShieldCheck },
  { name: "Query Logs", path: "/logs", icon: FileText }
];

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white border-r border-slate-700 p-5">
      <div className="flex items-center gap-3 mb-10">
        <Server className="text-blue-400" size={30} />
        <div>
          <h2 className="font-bold text-xl">DNS Manager</h2>
          <p className="text-xs text-slate-400">Management System</p>
        </div>
      </div>

      <nav className="space-y-2">
        {menu.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-lg transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            <Icon size={19} />
            {name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}