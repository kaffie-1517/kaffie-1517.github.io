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
      onPointerDown={(e) => {
        onFocus();
        // The top strip moves the window, like a title bar, except where a control sits (toolbar buttons, search).
        if (isTitleBar(e)) {
          e.preventDefault(); // stops the drag from selecting text inside the window
          controls.start(e);
        }
      }}
      onDoubleClick={(e) => isTitleBar(e) && toggleMax()}
      initial={{ opacity: 0, scale: 0.94, ...rect }}
      animate={{ opacity: 1, scale: 1, ...box }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.14 } }}
      transition={{ type: "spring", stiffness: 420, damping: 34 }}
      style={{ x, y, zIndex: z, position: "fixed" }}
      className={`glass-dark overflow-hidden rounded-[22px] text-zinc-100 transition-[filter] ${focused ? "" : "brightness-[0.92]"}`}
    >
      {/* Traffic lights sit inside the floating sidebar, as in macOS Tahoe. Grey when the window isn't focused. */}
      <div className="group absolute left-[20px] top-[20px] z-20 flex gap-2" onPointerDown={(e) => e.stopPropagation()}>
        <Light color={focused ? "#ff5f57" : "#5a5a5f"} label="Close" onClick={onClose} sign="×" />
        <Light color={focused ? "#febc2e" : "#5a5a5f"} label="Minimise" onClick={onClose} sign="−" />
        <Light color={focused ? "#28c840" : "#5a5a5f"} label={max ? "Restore" : "Maximise"} onClick={toggleMax} sign="+" />
      </div>
      <div className="h-full">{children}</div>
    </motion.section>
  );
}

const TITLE_BAR = 52;
const CONTROLS = "button, a, input, textarea, select, label, [role='button']";

function isTitleBar(e: React.PointerEvent | React.MouseEvent) {
  const top = (e.currentTarget as HTMLElement).getBoundingClientRect().top;
  return e.clientY - top < TITLE_BAR && !(e.target as HTMLElement).closest(CONTROLS);
}

function Light({ color, label, sign, onClick }: { color: string; label: string; sign: string; onClick: () => void }) {
  return (
    <button
      aria-label={label}
      onClick={onClick}
      style={{ background: color }}
      className="grid h-[13px] w-[13px] place-items-center rounded-full text-[10px] font-bold leading-none text-black/0 shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.25)] group-hover:text-black/60"
    >
      {sign}
    </button>
  );
}
