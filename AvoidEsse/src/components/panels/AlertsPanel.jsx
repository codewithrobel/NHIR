import AnimatedCard from "../AnimatedCard";
import { motion, AnimatePresence } from "framer-motion";
import { addResolution } from "../../store/resolutions";

export default function AlertsPanel({ alerts, onResolved }) {
  return (
    <AnimatedCard className="bg-white rounded-2xl shadow-xl p-4">
      <h4 className="text-slate-700 font-semibold mb-3 text-lg">Active Alerts</h4>
      {alerts && alerts.length > 0 ? (
        <ul className="space-y-2 max-h-64 overflow-y-auto">
          <AnimatePresence>
            {alerts.map((a) => (
              <motion.li
                key={a.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="p-3 rounded-lg bg-gradient-to-r from-red-100 to-red-50 text-red-700 text-sm shadow-sm hover:shadow-md hover:translate-y-[-2px] transition-all flex items-center justify-between gap-3"
              >
                <div className="flex-1">
                  <span className="block font-medium">{a.message}</span>
                  {a.disease && (
                    <span className="block text-xs text-red-600 mt-1">
                      Disease: {a.disease} | Risk Level: {a.riskLevel}
                    </span>
                  )}
                </div>
                <button
                  className="shrink-0 px-2 py-1 text-xs rounded bg-green-600 text-white hover:bg-green-700 transition-colors"
                  onClick={() => {
                    // BACKEND: POST /api/resolutions to save action
                    const action = prompt("Action taken / Resolution notes:") || "Resolved";
                    const entry = addResolution(a, action);
                    onResolved?.(entry);
                  }}
                >
                  Mark Resolved
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      ) : (
        <div className="text-center py-8">
          <div className="text-green-600 text-4xl mb-2">✅</div>
          <p className="text-slate-600 text-sm">No active alerts</p>
          <p className="text-slate-500 text-xs mt-1">All districts are within safe risk levels</p>
        </div>
      )}
    </AnimatedCard>
  );
}
