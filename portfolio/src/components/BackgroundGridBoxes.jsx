import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";

// Generate random grid square highlights (optimized for 60FPS scroll performance)
const GRID_TILES = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  top: `${Math.floor(Math.random() * 90)}%`,
  left: `${Math.floor(Math.random() * 90)}%`,
  size: Math.random() > 0.5 ? 40 : 80,
  duration: Math.random() * 4 + 4,
  delay: Math.random() * 4,
  color: i % 3 === 0 
    ? "hsl(262 83% 68% / 0.2)" 
    : i % 3 === 1 
    ? "hsl(186 85% 55% / 0.16)" 
    : "hsl(330 85% 65% / 0.16)",
}));

export const BackgroundGridBoxes = () => {
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  // Smooth spring physics for spotlight cursor movement
  const smoothX = useSpring(mouseX, { damping: 30, stiffness: 200, mass: 0.5 });
  const smoothY = useSpring(mouseY, { damping: 30, stiffness: 200, mass: 0.5 });

  const backgroundRadial = useTransform(
    [smoothX, smoothY],
    ([x, y]) => `radial-gradient(600px circle at ${x}px ${y}px, hsl(262 83% 68% / 0.14), hsl(186 85% 55% / 0.06) 40%, transparent 80%)`
  );

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-background">
      {/* Primary Grid Lines - Square Boxes Pattern */}
      <div 
        className="absolute inset-0 bg-grid opacity-60"
        style={{
          backgroundSize: "40px 40px",
        }}
      />

      {/* Larger Accent Grid Boxes Overlay */}
      <div 
        className="absolute inset-0 bg-grid-boxes opacity-30"
        style={{
          backgroundSize: "120px 120px",
        }}
      />

      {/* Interactive Spring Mouse Spotlight on Grid Boxes */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{
          background: backgroundRadial,
        }}
      />

      {/* Floating Animated Illuminated Grid Square Tiles */}
      <div className="absolute inset-0">
        {GRID_TILES.map((tile) => (
          <motion.div
            key={tile.id}
            className="absolute rounded-sm border border-primary/20"
            style={{
              top: tile.top,
              left: tile.left,
              width: tile.size,
              height: tile.size,
              backgroundColor: tile.color,
              boxShadow: `0 0 15px ${tile.color}`,
            }}
            animate={{
              opacity: [0, 0.7, 0.1, 0.8, 0],
              scale: [0.95, 1, 0.98, 1.02, 0.95],
            }}
            transition={{
              duration: tile.duration,
              delay: tile.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Center Vignette Radial Gradient (Theme aware, gracefully fades edges) */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 50% 50%, transparent 20%, hsl(var(--background) / 0.85) 85%)",
        }}
      />
    </div>
  );
};

export default BackgroundGridBoxes;
