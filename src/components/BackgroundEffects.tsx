import { motion } from "framer-motion";

const particles = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  size: 2 + (index % 4) * 2,
  top: `${(index * 11) % 100}%`,
  left: `${(index * 17) % 100}%`,
  duration: 9 + (index % 5) * 2,
  delay: index * 0.35,
}));

export function BackgroundEffects() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(250,240,202,0.2),transparent_36%),radial-gradient(circle_at_86%_8%,rgba(244,211,94,0.2),transparent_36%),radial-gradient(circle_at_82%_76%,rgba(238,150,75,0.16),transparent_38%),linear-gradient(180deg,#0d3b66_0%,#0d3b66_58%,#0b355a_100%)]" />
      <div className="grid-overlay absolute inset-0 opacity-45" />

      <motion.div
        className="absolute -left-16 top-14 h-72 w-72 rounded-[2.5rem] border border-cornsilk/12 bg-gradient-to-br from-gold/20 via-sandy/8 to-transparent"
        animate={{ x: [0, 22, -8, 0], y: [0, -14, 16, 0], scale: [1, 1.04, 0.98, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[-7rem] top-24 h-[24rem] w-[24rem] rounded-[2.5rem] border border-cornsilk/10 bg-gradient-to-br from-cornsilk/18 via-gold/10 to-transparent"
        animate={{ x: [0, -20, 14, 0], y: [0, 14, -18, 0], scale: [1, 0.98, 1.04, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-8rem] left-1/2 h-[20rem] w-[20rem] -translate-x-1/2 rounded-[2.5rem] border border-cornsilk/10 bg-gradient-to-br from-tomato/14 via-sandy/10 to-transparent"
        animate={{ x: [0, -16, 18, 0], y: [0, -12, 10, 0], scale: [1, 1.03, 0.98, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-cornsilk/35"
          style={{
            top: particle.top,
            left: particle.left,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
          }}
          animate={{ y: [0, -20, 0], opacity: [0.12, 0.28, 0.12], scale: [1, 1.15, 1] }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
