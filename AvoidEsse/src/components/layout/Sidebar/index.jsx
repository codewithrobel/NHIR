import { NavLink } from "react-router-dom";
import { FiHome, FiBarChart2, FiBell, FiSettings } from "react-icons/fi";

const navItems = [
  { to: "/", label: "Dashboard", icon: <FiHome /> },
  { to: "/reports", label: "Reports", icon: <FiBarChart2 /> },
  { to: "/alerts", label: "Alerts", icon: <FiBell /> },
  { to: "/settings", label: "Settings", icon: <FiSettings /> },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gradient-to-b from-sky-50 via-white to-slate-50 shadow-lg hidden md:flex flex-col border-r border-slate-200">
      {/* Logo */}
      <div className="h-16 flex items-center justify-center border-b border-slate-200">
        <h1 className="text-2xl font-extrabold text-sky-600 tracking-wide">
          HealthRadar
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 transition-all duration-300 
              hover:bg-sky-50 hover:text-sky-700 hover:shadow-sm group
              ${
                isActive
                  ? "bg-gradient-to-r from-sky-200 to-sky-100 text-sky-800 font-semibold shadow-md"
                  : ""
              }`
            }
          >
            <span className="text-xl group-hover:scale-110 transition-transform duration-200">
              {item.icon}
            </span>
            <span className="text-sm md:text-base">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-200 text-xs text-slate-400 text-center">
        © 2025 <span className="font-semibold text-sky-600">HealthRadar</span>
      </div>
    </aside>
  );
}
