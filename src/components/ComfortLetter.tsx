import { motion } from "framer-motion";

interface ComfortLetterProps {
  onNext: () => void;
}

const ComfortLetter = ({ onNext }: ComfortLetterProps) => {
  return (
    <div className="cozy-container relative">
      <motion.div
        className="max-w-md mx-auto w-full"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h2
          className="text-2xl md:text-3xl font-bold text-primary text-center mb-8"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          A Teddy Day Note 🤎
        </motion.h2>

        <motion.div
          className="bg-card rounded-3xl p-8 md:p-10 soft-shadow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          style={{
            background: `linear-gradient(145deg, hsl(var(--warm-white)), hsl(var(--card)))`,
          }}
        >
          <div className="handwritten-text text-xl md:text-2xl space-y-4">
            <p>Dear Avni,</p>
            <p>
              Teddies are there for comfort,
              <br />
              for quiet moments, and for days
              <br />
              when words aren't needed.
            </p>
            <p>
              In a way, you feel like that to me —
              <br />
              calm, safe, and reassuring.
            </p>
            <p>
              This is just a small reminder
              <br />
              that you're appreciated
              <br />
              and never taken for granted.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="flex justify-center mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <motion.button
            className="glow-button"
            onClick={onNext}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            🧸 Choose a Teddy
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ComfortLetter;
