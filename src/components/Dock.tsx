"use client";

import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { apps, type AppId } from "@/content";
import { AppIcon } from "./icons";

export function Dock({ open, onOpen }: { open: AppId[]; onOpen: (id: AppId) => void }) {
  const mouseX = useMotionValue(Infinity);
  return (
    <nav
      aria-label="Dock"
      onMouseMove={(e) => mouseX.set(e.clientX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className="fixed bottom-3 left-1/2 z-[9000] flex -translate-x-1/2 items-end gap-3 rounded-[22px] border border-white/15 bg-white/10 px-3 pb-2 pt-2 backdrop-blur-2xl"
    >
      {apps.map((a) => (
        <DockItem key={a.id} id={a.id} label={a.label} mouseX={mouseX} isOpen={open.includes(a.id)} onOpen={onOpen} />
      ))}
    </nav>
  );
}

function DockItem({
  id,
  label,
  mouseX,
  isOpen,
  onOpen,
}: {
  id: AppId;
  label: string;
  mouseX: MotionValue<number>;
  isOpen: boolean;
  onOpen: (id: AppId) => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const distance = useTransform(mouseX, (v) => {
    const b = ref.current?.getBoundingClientRect();
    return b ? v - b.x - b.width / 2 : Infinity;
  });
  const size = useSpring(useTransform(distance, [-140, 0, 140], [52, 76, 52]), { stiffness: 380, damping: 26 });

  return (
    <div className="group relative flex flex-col items-center">
      <span className="pointer-events-none absolute -top-11 whitespace-nowrap rounded-lg border border-white/10 bg-zinc-800/95 px-3 py-1 text-sm text-zinc-100 opacity-0 transition-opacity group-hover:opacity-100">
        {label}
      </span>
      <motion.button ref={ref} aria-label={`Open ${label}`} style={{ width: size, height: size }} onClick={() => onOpen(id)} whileTap={{ scale: 0.9 }}>
        <AppIcon id={id} />
      </motion.button>
      <span className={`mt-1 h-1 w-1 rounded-full ${isOpen ? "bg-white/70" : "bg-transparent"}`} />
    </div>
  );
}
