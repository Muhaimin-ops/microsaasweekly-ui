import { motion } from 'motion/react';

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Subtle Moving Grid */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      {/* Floating Geometric Elements */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute top-10 right-20 w-64 h-64 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(108, 99, 255, 0.02) 0%, transparent 70%)'
        }}
      />
      
      <motion.div
        animate={{
          x: [0, -80, 0],
          y: [0, 60, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute bottom-20 left-20 w-80 h-80 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(0, 200, 150, 0.015) 0%, transparent 70%)'
        }}
      />

      {/* Subtle Vertical Lines */}
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={i}
          animate={{
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-purple-500/5 to-transparent"
          style={{
            left: `${20 + i * 15}%`,
          }}
        />
      ))}
      
      {/* Dotted Overlay */}
      <div className="absolute inset-0 dot-grid opacity-20" />
    </div>
  );
}