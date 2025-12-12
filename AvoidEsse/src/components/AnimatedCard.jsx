import { motion } from "framer-motion";

export default function AnimatedCard({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ delay, duration: 0.5, type: "spring", stiffness: 100 }}
      whileHover={{ y: -3, scale: 1.02, boxShadow: "0 15px 25px rgba(0,0,0,0.1)" }}
      className={`bg-white rounded-2xl shadow-md p-5 transition-all duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
}
