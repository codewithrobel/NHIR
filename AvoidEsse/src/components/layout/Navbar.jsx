import { FiSearch, FiBell, FiChevronDown } from "react-icons/fi";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <header className="h-16 bg-white/70 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-50">
      {/* Left: Search */}
      <div className="flex items-center gap-2 w-64 bg-slate-100 rounded-full px-3 py-1.5 shadow-sm focus-within:ring-2 focus-within:ring-indigo-500 transition-all">
        <FiSearch className="text-slate-400 text-lg" />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent text-sm text-slate-700 w-full focus:outline-none"
        />
      </div>

      {/* Right: Notifications + Profile */}
      <div className="flex items-center gap-6">
        {/* Notification Bell */}
        <motion.button
          whileHover={{ scale: 1.2, rotate: 10 }}
          whileTap={{ scale: 0.9 }}
          className="relative"
        >
          <FiBell className="text-slate-600 text-xl" />
          <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-medium shadow">
            3
          </span>
        </motion.button>

        {/* Profile Section */}
        <div className="flex items-center gap-3 cursor-pointer group">
          <img
            src="https://i.pravatar.cc/40"
            alt="profile"
            className="w-9 h-9 rounded-full ring-2 ring-slate-200 group-hover:ring-indigo-400 transition"
          />
          <span className="text-slate-700 text-sm font-medium">Sumit</span>
          <FiChevronDown className="text-slate-500 text-sm group-hover:text-indigo-500 transition" />
        </div>
      </div>
    </header>
  );
}
