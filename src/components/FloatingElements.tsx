import { motion } from "framer-motion";

const hearts = ["🤎", "💗", "🧸", "☁️", "✨", "💕"];

const FloatingElements = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((emoji, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl md:text-3xl opacity-20"
          style={{
            left: `${10 + (i * 15) % 80}%`,
            top: `${5 + (i * 20) % 70}%`,
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, i % 2 === 0 ? 10 : -10, 0],
            rotate: [0, i % 2 === 0 ? 5 : -5, 0],
          }}
          transition={{
            duration: 4 + i * 0.8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        >
          {emoji}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingElements;
