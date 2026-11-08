"use client";

import { motion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    // Nur Bewegung, kein Ausblenden: Inhalte bleiben ab dem ersten Paint
    // sichtbar (besser für LCP und für Crawler mit Screenshot-Rendering).
    <motion.div
      initial={{ y: 12 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
