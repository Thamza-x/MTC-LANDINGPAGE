import React from 'react';
import { motion } from 'framer-motion';

const FloatingShapes = () => {
  const shapes = [
    { size: 60, color: 'from-blue-400 to-cyan-500', delay: 0 },
    { size: 80, color: 'from-cyan-400 to-blue-500', delay: 2 },
    { size: 40, color: 'from-blue-300 to-cyan-400', delay: 4 },
    { size: 100, color: 'from-cyan-400 to-blue-600', delay: 1 },
    { size: 50, color: 'from-blue-400 to-indigo-500', delay: 3 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {shapes.map((shape, index) => (
        <motion.div
          key={index}
          className={`absolute bg-gradient-to-r ${shape.color} rounded-full opacity-10 blur-xl`}
          style={{
            width: shape.size,
            height: shape.size,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            x: [0, 30, -30, 0],
            y: [0, -30, 30, 0],
            scale: [1, 1.2, 0.8, 1],
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            repeat: Infinity,
            delay: shape.delay,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

export default FloatingShapes;