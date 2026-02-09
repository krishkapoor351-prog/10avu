import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import teddySmiling from "@/assets/teddy-smiling.png";
import teddySleepy from "@/assets/teddy-sleepy.png";
import teddyHeart from "@/assets/teddy-heart.png";
import teddyHugging from "@/assets/teddy-hugging.png";
import teddyTiny from "@/assets/teddy-tiny.png";

interface PickATeddyProps {
  onNext: () => void;
}

const teddies = [
  {
    id: "smiling",
    name: "Smiling Teddy",
    image: teddySmiling,
    message: "You make things feel lighter.",
  },
  {
    id: "sleepy",
    name: "Sleepy Teddy",
    image: teddySleepy,
    message: "You're comforting to be around.",
  },
  {
    id: "heart",
    name: "Heart Teddy",
    image: teddyHeart,
    message: "You're special to me.",
  },
  {
    id: "hugging",
    name: "Hugging Teddy",
    image: teddyHugging,
    message: "You make me feel calm.",
  },
  {
    id: "tiny",
    name: "Tiny Teddy",
    image: teddyTiny,
    message: "You matter more than you know.",
  },
];

const PickATeddy = ({ onNext }: PickATeddyProps) => {
  const [clickedTeddies, setClickedTeddies] = useState<Set<string>>(new Set());
  const [activeTeddy, setActiveTeddy] = useState<string | null>(null);

  const handleTeddyClick = (id: string) => {
    setActiveTeddy(id);
    setClickedTeddies((prev) => new Set([...prev, id]));
  };

  const allClicked = clickedTeddies.size === teddies.length;

  return (
    <div className="cozy-container relative">
      <motion.div
        className="max-w-2xl mx-auto w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h2
          className="text-2xl md:text-3xl font-bold text-primary text-center mb-2"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Pick a Teddy for You 🤍
        </motion.h2>

        <motion.p
          className="text-muted-foreground text-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Tap each teddy to reveal a message
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-8">
          {teddies.map((teddy, i) => (
            <motion.div
              key={teddy.id}
              className={`teddy-card flex flex-col items-center text-center ${
                clickedTeddies.has(teddy.id) ? "selected" : ""
              } ${teddy.id === "tiny" ? "col-span-2 md:col-span-1" : ""}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              onClick={() => handleTeddyClick(teddy.id)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <motion.img
                src={teddy.image}
                alt={teddy.name}
                className="w-24 h-24 md:w-28 md:h-28 object-contain mb-3"
                animate={
                  activeTeddy === teddy.id
                    ? { scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }
                    : {}
                }
                transition={{ duration: 0.5 }}
              />
              <p className="text-sm font-semibold text-primary mb-2">
                {teddy.name}
              </p>

              <AnimatePresence>
                {clickedTeddies.has(teddy.id) && (
                  <motion.p
                    className="text-sm text-accent font-medium font-handwritten text-lg"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    "{teddy.message}"
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {allClicked && (
            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <motion.button
                className="glow-button"
                onClick={onNext}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Continue 💗
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {!allClicked && (
          <p className="text-center text-sm text-muted-foreground">
            {clickedTeddies.size}/{teddies.length} teddies clicked
          </p>
        )}
      </motion.div>
    </div>
  );
};

export default PickATeddy;
