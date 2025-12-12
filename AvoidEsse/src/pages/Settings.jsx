import { motion } from "framer-motion";
import { useState } from "react";
import { FiUser, FiBell, FiMap, FiShield, FiHelpCircle, FiLogOut } from "react-icons/fi";

const tabs = [
  { id: "profile", label: "Profile", icon: <FiUser /> },
  { id: "alerts", label: "Alerts & Notifications", icon: <FiBell /> },
  { id: "dashboard", label: "Dashboard Preferences", icon: <FiMap /> },
  { id: "privacy", label: "Privacy & Data", icon: <FiShield /> },
  { id: "help", label: "Help & Support", icon: <FiHelpCircle /> },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 min-h-screen bg-slate-50 p-6">
      {/* Sidebar */}
      <aside className="bg-white rounded-2xl shadow-lg p-4 space-y-2 h-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-left transition 
              ${
                activeTab === tab.id
                  ? "bg-sky-100 text-sky-700 font-semibold shadow-sm"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
          >
            <span className="text-lg">{tab.icon}</span>
            {tab.label}
          </button>
        ))}

        <button className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-left text-red-500 hover:bg-red-50 transition">
          <FiLogOut className="text-lg" />
          Logout
        </button>
      </aside>

      {/* Content */}
      <motion.section
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="md:col-span-3 bg-white rounded-2xl shadow-xl p-6"
      >
        {activeTab === "profile" && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-700">Profile Settings</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm text-slate-500">Full Name</label>
                <input
                  type="text"
                  defaultValue="John Doe"
                  className="w-full mt-1 px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sky-400"
                />
              </div>
              <div>
                <label className="text-sm text-slate-500">Email</label>
                <input
                  type="email"
                  defaultValue="john@example.com"
                  className="w-full mt-1 px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sky-400"
                />
              </div>
            </div>
            <button className="px-4 py-2 rounded-lg bg-sky-600 text-white hover:bg-sky-700 transition">
              Save Changes
            </button>
          </div>
        )}

        {activeTab === "alerts" && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-700">Alerts & Notifications</h2>
            <div className="space-y-3">
              {["High-risk Outbreaks", "Moderate Alerts", "Weekly Summary"].map((label, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-slate-200">
                  <span className="text-slate-600">{label}</span>
                  <input type="checkbox" defaultChecked className="h-5 w-10 appearance-none rounded-full bg-slate-200 checked:bg-sky-500 relative transition-colors cursor-pointer align-middle" />
                </div>
              ))}
            </div>
            <div className="mt-4">
              <label className="text-sm text-slate-500">Alert Delivery</label>
              <select className="w-full mt-1 px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sky-400">
                <option>Dashboard Only</option>
                <option>Email</option>
                <option>SMS / WhatsApp</option>
              </select>
            </div>
          </div>
        )}

        {activeTab === "dashboard" && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-700">Dashboard Preferences</h2>
            <div>
              <label className="text-sm text-slate-500">Theme</label>
              <select className="w-full mt-1 px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sky-400">
                <option>Light</option>
                <option>Dark</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-slate-500">Default Time Range</label>
              <select className="w-full mt-1 px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sky-400">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>Custom</option>
              </select>
            </div>
          </div>
        )}

        {activeTab === "privacy" && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-700">Privacy & Data</h2>
            <div className="flex items-center justify-between p-3 rounded-lg border border-slate-200">
              <span className="text-slate-600">Allow anonymized health check-ins</span>
              <input type="checkbox" defaultChecked className="h-5 w-10 appearance-none rounded-full bg-slate-200 checked:bg-sky-500 relative transition-colors cursor-pointer align-middle" />
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg border border-slate-200">
              <span className="text-slate-600">Use location data for hyperlocal alerts</span>
              <input type="checkbox" className="h-5 w-10 appearance-none rounded-full bg-slate-200 checked:bg-sky-500 relative transition-colors cursor-pointer align-middle" />
            </div>
            <button className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition">
              Download My Data
            </button>
          </div>
        )}

        {activeTab === "help" && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-700">Help & Support</h2>
            <p className="text-slate-600">Find answers or reach out for support.</p>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 rounded-lg bg-sky-100 text-sky-700 hover:bg-sky-200 transition">
                📘 FAQ & User Guide
              </button>
              <button className="w-full px-4 py-2 rounded-lg bg-sky-100 text-sky-700 hover:bg-sky-200 transition">
                🐞 Report an Issue
              </button>
              <button className="w-full px-4 py-2 rounded-lg bg-sky-100 text-sky-700 hover:bg-sky-200 transition">
                ✉️ Contact Support
              </button>
            </div>
          </div>
        )}
      </motion.section>
    </div>
  );
}
