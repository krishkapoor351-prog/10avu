import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import FloatingElements from "@/components/FloatingElements";
import LandingPage from "@/components/LandingPage";
import ComfortLetter from "@/components/ComfortLetter";
import PickATeddy from "@/components/PickATeddy";
import VirtualHug from "@/components/VirtualHug";
import ClosingMessage from "@/components/ClosingMessage";

type Page = "landing" | "letter" | "pick" | "hug" | "closing";

const pageTransition = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.5 },
};

const Index = () => {
  const [currentPage, setCurrentPage] = useState<Page>("landing");

  const goTo = (page: Page) => setCurrentPage(page);

  return (
    <div className="min-h-screen overflow-hidden relative">
      <FloatingElements />

      <AnimatePresence mode="wait">
        <motion.div key={currentPage} {...pageTransition} className="relative z-10">
          {currentPage === "landing" && (
            <LandingPage onNext={() => goTo("letter")} />
          )}
          {currentPage === "letter" && (
            <ComfortLetter onNext={() => goTo("pick")} />
          )}
          {currentPage === "pick" && (
            <PickATeddy onNext={() => goTo("hug")} />
          )}
          {currentPage === "hug" && (
            <VirtualHug onNext={() => goTo("closing")} />
          )}
          {currentPage === "closing" && (
            <ClosingMessage onRestart={() => goTo("landing")} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Index;
