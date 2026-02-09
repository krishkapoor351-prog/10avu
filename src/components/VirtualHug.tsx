import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import teddyHugging from "@/assets/teddy-hugging.png";

interface VirtualHugProps {
  onNext: () => void;
}

const VirtualHug = ({ onNext }: VirtualHugProps) => {
  const [hugged, setHugged] = useState(false);

  return (
    <div className="cozy-container relative">
      <motion.div
        className="max-w-md mx-auto w-full text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h2
          className="text-2xl md:text-3xl font-bold text-primary mb-6"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          A Gentle Hug 🤍
        </motion.h2>

        <motion.div
          className="bg-card rounded-3xl p-8 soft-shadow mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          style={{
            background: `linear-gradient(145deg, hsl(var(--warm-white)), hsl(var(--card)))`,
          }}
        >
          <p className="handwritten-text text-xl md:text-2xl leading-relaxed">
            Whenever things feel quiet or overwhelming,
            <br />
            imagine this as a small hug —
            <br />
            just for you.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!hugged ? (
            <motion.button
              key="hug-button"
              className="glow-button text-xl"
              onClick={() => setHugged(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              Receive a Hug 🫂
            </motion.button>
          ) : (
            <motion.div
              key="hug-received"
              className="flex flex-col items-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                className="rounded-full p-8 mb-6 hug-glow"
                style={{
                  background: `radial-gradient(circle, hsl(var(--secondary)), hsl(var(--cream)))`,
                }}
              >
                <motion.img
                  src={teddyHugging}
                  alt="Hugging teddy"
                  className="w-32 h-32 object-contain"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </motion.div>

              <motion.p
                className="text-xl font-handwritten text-accent mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                You're hugged, Avni 💗
              </motion.p>

              <motion.button
                className="glow-button"
                onClick={onNext}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Continue 🧸
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default VirtualHug;
