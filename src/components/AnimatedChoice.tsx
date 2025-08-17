"use client";

import { motion } from "framer-motion";

interface AnimatedChoiceProps {
  label: string;
  iconSrc?: string;
  onClick: () => void;
}

export default function AnimatedChoice({ label, iconSrc, onClick }: AnimatedChoiceProps) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05, backgroundColor: "#e0f2fe" }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex items-center gap-4 w-full p-4 bg-blue-100 rounded-lg hover:bg-blue-200"
    >
      {iconSrc && <img src={iconSrc} alt={label} className="w-10 h-10" />}
      <span>{label}</span>
    </motion.button>
  );
}
