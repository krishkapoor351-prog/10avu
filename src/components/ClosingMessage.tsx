import { motion } from "framer-motion";
import teddyHero from "@/assets/teddy-hero.png";

interface ClosingMessageProps {
  onRestart: () => void;
}

const ClosingMessage = ({ onRestart }: ClosingMessageProps) => {
  const handleSendSmile = () => {
    if (navigator.share) {
      navigator.share({
        title: "Happy Teddy Day! 🧸",
        text: "A cozy teddy hug, just for you 💗",
        url: window.location.href,
      });
    } else {
      window.open(
        `https://wa.me/?text=${encodeURIComponent(
          "Happy Teddy Day! 🧸💗 Here's a cozy hug for you: " +
            window.location.href
        )}`,
        "_blank"
      );
    }
  };

  return (
    <div className="cozy-container relative">
      <motion.div
        className="max-w-md mx-auto w-full text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <motion.img
            src={teddyHero}
            alt="Teddy bear"
            className="w-32 h-32 mx-auto object-contain"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        <motion.h2
          className="text-2xl md:text-4xl font-bold text-primary mb-6"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          Teddy Day, Wrapped in Warmth 🧸💗
        </motion.h2>

        <motion.div
          className="bg-card rounded-3xl p-8 md:p-10 soft-shadow mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          style={{
            background: `linear-gradient(145deg, hsl(var(--warm-white)), hsl(var(--card)))`,
          }}
        >
          <div className="handwritten-text text-xl md:text-2xl space-y-4">
            <p>Happy Teddy Day, Avni.</p>
            <p>
              Even from a distance,
              <br />
              I hope this reminds you
              <br />
              that you're cared for,
              <br />
              thought of, and valued.
            </p>
            <p>I'm really glad you're my comfort person.</p>
          </div>

          <motion.div
            className="mt-8 pt-6"
            style={{ borderTop: `1px solid hsl(var(--border))` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <p className="font-handwritten text-xl text-primary">— Krish 💗</p>
            <p className="text-sm text-muted-foreground mt-1">10 Feb</p>
          </motion.div>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <motion.button
            className="glow-button"
            onClick={onRestart}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Feel the Hug Again 🧸
          </motion.button>

          <motion.button
            className="px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 bg-card text-primary border-2 border-accent hover:bg-secondary"
            onClick={handleSendSmile}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Send a Cozy Smile 😊
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ClosingMessage;
