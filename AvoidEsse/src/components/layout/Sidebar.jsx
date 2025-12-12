import { NavLink, Link } from "react-router-dom";
import { FiHome, FiMap, FiBarChart2, FiBell, FiSettings } from "react-icons/fi";

const navItems = [
  { to: "/", label: "Dashboard", icon: <FiHome /> },
  { to: "/district", label: "District wise", icon: <FiMap /> },
  { to: "/reports", label: "Reports", icon: <FiBarChart2 /> },
  { to: "/alerts", label: "Alerts", icon: <FiBell /> },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-100 hidden md:flex flex-col border-r border-slate-200">
      {/* Logo */}
      <div className="h-16 flex items-center justify-center border-b border-slate-200">
        <Link to="/landing" className="focus:outline-none focus:ring-2 focus:ring-sky-400 rounded px-2 py-1 flex items-center gap-2">
          <img src="/logo-final.png" alt="North-East AquaHealth Monitor" className="h-10 w-10 object-contain" />
          <span className="text-sm font-semibold text-slate-700 hidden md:inline">North-East AquaHealth Monitor</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-3">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-md text-slate-700 transition-all
              hover:bg-slate-200/80 hover:text-slate-900
              ${isActive ? "bg-slate-300 text-slate-900 font-semibold" : "bg-slate-100"}`
            }
          >
            <span className="text-lg">{item.icon}</span>
            <span className="text-base">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Settings at bottom */}
      <div className="p-4 border-t border-slate-200">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-md text-slate-700 transition-all
            hover:bg-slate-200/80 hover:text-slate-900
            ${isActive ? "bg-slate-300 text-slate-900 font-semibold" : "bg-slate-100"}`
          }
        >
          <span className="text-lg"><FiSettings /></span>
          <span className="text-base">Settings</span>
        </NavLink>
      </div>
    </aside>
  );
}
