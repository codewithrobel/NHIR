import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaHeartbeat } from "react-icons/fa";
import { SummaryAPI } from "../../api/endpoints";

function CardWrapper({ children, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.4, type: "spring" }}
      className={`rounded-2xl shadow-lg bg-white p-6 border border-gray-100 ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default function ParameterCard() {
  const [weeklyCases, setWeeklyCases] = useState(0);

  useEffect(() => {
    SummaryAPI.list({})
      .then((res) => {
        const total = res.data.reduce(
          (sum, row) => sum + (row.hospitalCaseCount || 0),
          0
        );
        setWeeklyCases(total);
      })
      .catch(() => {});
  }, []);

  return (
    <CardWrapper>
      <div className="flex items-center space-x-4">
        <div className="p-4 rounded-full bg-gradient-to-r from-blue-400 to-indigo-500 text-white">
          <FaHeartbeat size={28} />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-700">Key Parameter</h2>
          <p className="text-2xl font-bold text-gray-900">{weeklyCases}</p>
          <p className="text-sm text-gray-500">Cases reported this week</p>
        </div>
      </div>
    </CardWrapper>
  );
}
