"use client";

import { motion } from "framer-motion";

interface AnimatedImageProps {
  src: string;
  alt?: string;
}

export default function AnimatedImage({ src, alt }: AnimatedImageProps) {
  return (
    <motion.img
      src={src}
      alt={alt}
      initial={{ opacity: 0, y: -20, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="mx-auto w-64 h-64 object-contain"
    />
  );
}
