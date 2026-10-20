"use client";

import { motion, useAnimationControls, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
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
      className="glass fixed bottom-2 left-1/2 z-[9000] flex h-[74px] -translate-x-1/2 items-end gap-2.5 rounded-[26px] px-2.5 pb-[7px]"
    >
      {apps.map((a) => (
        <div key={a.id} className="flex items-end gap-2.5">
          {/* macOS puts a divider between apps and utilities */}
          {a.id === "terminal" && <span aria-hidden className="mb-2 h-12 w-px self-end bg-white/25" />}
          <DockItem id={a.id} label={a.label} mouseX={mouseX} isOpen={open.includes(a.id)} onOpen={onOpen} />
        </div>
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
  const size = useSpring(useTransform(distance, [-150, 0, 150], [56, 84, 56]), { stiffness: 400, damping: 28 });
  const bounce = useAnimationControls();

  const launch = () => {
    if (!isOpen) bounce.start({ y: [0, -22, 0, -10, 0], transition: { duration: 0.7, ease: "easeOut" } });
    onOpen(id);
  };

  return (
    <div className="group relative flex flex-col items-center">
      <span className="glass-dark pointer-events-none absolute -top-12 whitespace-nowrap rounded-lg px-3 py-1 text-[13px] text-white opacity-0 transition-opacity delay-75 group-hover:opacity-100">
        {label}
      </span>
      <motion.button ref={ref} aria-label={`Open ${label}`} animate={bounce} style={{ width: size, height: size }} onClick={launch} whileTap={{ filter: "brightness(0.7)" }}>
        <AppIcon id={id} />
      </motion.button>
      <span className={`absolute -bottom-[5px] h-[4px] w-[4px] rounded-full ${isOpen ? "bg-white/80" : "bg-transparent"}`} />
    </div>
  );
}
