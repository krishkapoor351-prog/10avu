import { motion } from "framer-motion";
import teddyHero from "@/assets/teddy-hero.png";

interface LandingPageProps {
  onNext: () => void;
}

const LandingPage = ({ onNext }: LandingPageProps) => {
  return (
    <div className="cozy-container relative">
      <motion.div
        className="flex flex-col items-center text-center max-w-lg mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="mb-8"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <img
            src={teddyHero}
            alt="Cute teddy bear"
            className="w-48 h-48 md:w-64 md:h-64 object-contain drop-shadow-lg"
          />
        </motion.div>

        <motion.h1
          className="text-3xl md:text-5xl font-bold text-primary mb-4 leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          🧸 Happy Teddy Day,
          <br />
          <span className="text-accent">My Comfort Person</span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-muted-foreground mb-10 font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          A little hug, whenever you need one
        </motion.p>

        <motion.button
          className="glow-button"
          onClick={onNext}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          👉 Open Your Teddy Hug
        </motion.button>
      </motion.div>
    </div>
  );
};

export default LandingPage;
