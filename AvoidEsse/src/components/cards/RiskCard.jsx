import React from "react";
import { motion } from "framer-motion";
import { FaArrowUp, FaArrowDown, FaMinusCircle } from "react-icons/fa";
import AnimatedCard from "../AnimatedCard";

export default function RiskCard({ title, value, status, trend }) {
  // Handle different value formats
  const displayValue = typeof value === 'string' ? value : value?.toLocaleString?.() || '0';
  
  // Determine status if not provided
  const riskStatus = status || "low";

  const statusConfig = {
    high: {
      badge: "bg-gradient-to-r from-red-400 to-red-600 text-white",
      icon: <FaArrowUp className="text-red-500" />,
    },
    medium: {
      badge: "bg-gradient-to-r from-amber-300 to-amber-500 text-white",
      icon: <FaMinusCircle className="text-amber-500" />,
    },
    low: {
      badge: "bg-gradient-to-r from-emerald-400 to-green-600 text-white",
      icon: <FaArrowDown className="text-emerald-500" />,
    },
  };

  const { badge, icon } = statusConfig[riskStatus];

  return (
    <AnimatedCard>
      <motion.div
        whileHover={{ scale: 1.03, y: -2 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="flex flex-col"
      >
        <div className="flex justify-between items-center">
          <h4 className="text-slate-600 text-sm font-medium">{title}</h4>
          <span
            className={`text-xs px-3 py-1 rounded-full font-semibold tracking-wide shadow-sm ${badge}`}
          >
            {riskStatus.toUpperCase()}
          </span>
        </div>
        <div className="mt-4 flex items-center space-x-2">
          <span className="text-3xl font-extrabold text-slate-800">{displayValue}</span>
          {icon}
        </div>
        <div className="text-xs text-slate-500 mt-2 italic">{trend || "Live Data"}</div>
      </motion.div>
    </AnimatedCard>
  );
}
