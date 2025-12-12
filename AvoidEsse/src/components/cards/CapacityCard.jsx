import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MdHealthAndSafety } from "react-icons/md";
import { HospitalAPI } from "../../api/endpoints"; // ✅ import API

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

export default function CapacityCard() {
  const [capacity, setCapacity] = useState(0);

  useEffect(() => {
    HospitalAPI.list({ limit: 1 })
      .then((res) => {
        const occupiedBeds = res.data?.[0]?.hospitalCaseCount || 0;
        const totalBeds = 150; // fallback if not in DB
        setCapacity(Math.round((occupiedBeds / totalBeds) * 100));
      })
      .catch(() => {});
  }, []);

  return (
    <CardWrapper>
      <div className="flex items-center space-x-4">
        <div className="p-4 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 text-white">
          <MdHealthAndSafety size={28} />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-700">Hospital Capacity</h2>
          <p className="text-2xl font-bold text-gray-900">{capacity}%</p>
          <p className="text-sm text-gray-500">Beds occupied</p>
        </div>
      </div>
    </CardWrapper>
  );
}
