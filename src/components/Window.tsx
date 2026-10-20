"use client";

import { motion, useDragControls, useMotionValue, animate } from "framer-motion";
import { useState, type RefObject } from "react";

export type Rect = { left: number; top: number; width: number; height: number };

const MENU_BAR = 32;
const DOCK_SPACE = 96;

type Props = {
  title: string;
  rect: Rect;
  z: number;
  focused: boolean;
  bounds: RefObject<HTMLDivElement | null>;
  onFocus: () => void;
  onClose: () => void;
  children: React.ReactNode;
};

export function Window({ title, rect, z, focused, bounds, onFocus, onClose, children }: Props) {
  const controls = useDragControls();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [max, setMax] = useState(false);

  const toggleMax = () => {
    animate(x, 0, { duration: 0.2 });
    animate(y, 0, { duration: 0.2 });
    setMax((m) => !m);
  };

  const box = max
    ? { left: 8, top: MENU_BAR + 6, width: window.innerWidth - 16, height: window.innerHeight - MENU_BAR - DOCK_SPACE }
    : rect;

  return (
    <motion.section
      role="dialog"
      aria-label={title}
      drag={!max}
      dragControls={controls}
      dragListener={false}
      dragMomentum={false}
      dragConstraints={bounds}
      dragElastic={0.04}
      onPointerDown={onFocus}
      initial={{ opacity: 0, scale: 0.94, ...rect }}
      animate={{ opacity: 1, scale: 1, ...box }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.14 } }}
      transition={{ type: "spring", stiffness: 420, damping: 34 }}
      style={{ x, y, zIndex: z, position: "fixed" }}
      className={`overflow-hidden rounded-xl border bg-[#1e1e20] text-zinc-100 ${
        focused ? "border-white/15 shadow-[0_30px_80px_rgba(0,0,0,0.6)]" : "border-white/10 shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
      }`}
    >
      {/* Invisible title bar: drag to move, double-click to maximise. */}
      <div
        className="absolute inset-x-0 top-0 z-10 h-11 cursor-grab active:cursor-grabbing"
        onPointerDown={(e) => {
          e.preventDefault(); // stops the drag from selecting text inside the window
          controls.start(e);
        }}
        onDoubleClick={toggleMax}
      />
      <div className="group absolute left-4 top-4 z-20 flex gap-2" onPointerDown={(e) => e.stopPropagation()}>
        <Light color="#ff5f57" label="Close" onClick={onClose} sign="×" />
        <Light color="#febc2e" label="Minimise" onClick={onClose} sign="−" />
        <Light color="#28c840" label={max ? "Restore" : "Maximise"} onClick={toggleMax} sign="+" />
      </div>
      <div className="h-full">{children}</div>
    </motion.section>
  );
}

function Light({ color, label, sign, onClick }: { color: string; label: string; sign: string; onClick: () => void }) {
  return (
    <button
      aria-label={label}
      onClick={onClick}
      style={{ background: color }}
      className="grid h-3 w-3 place-items-center rounded-full text-[9px] font-bold leading-none text-black/0 group-hover:text-black/60"
    >
      {sign}
    </button>
  );
}
