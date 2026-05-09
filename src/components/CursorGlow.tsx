import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CursorGlow() {
  const pointerX = useMotionValue(-200);
  const pointerY = useMotionValue(-200);
  const x = useSpring(pointerX, { stiffness: 180, damping: 22, mass: 0.35 });
  const y = useSpring(pointerY, { stiffness: 180, damping: 22, mass: 0.35 });

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      pointerX.set(event.clientX - 28);
      pointerY.set(event.clientY - 28);
    };

    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [pointerX, pointerY]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-30 hidden h-14 w-14 rounded-full border border-cornsilk/30 bg-cornsilk/8 md:block"
      style={{ x, y }}
    />
  );
}
