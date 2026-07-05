import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiChevronUp } from "react-icons/hi";

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.7, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 20 }}
          transition={{ duration: 0.25 }}
          onClick={scrollToTop}
          className="fixed bottom-44 right-6 z-[999] flex h-14 w-14 items-center justify-center rounded-full border border-yellow-400/30 bg-gradient-to-b from-yellow-400 to-yellow-500 text-black shadow-[0_15px_40px_rgba(251,191,36,0.35)] transition-transform duration-300 hover:scale-110"
          aria-label="Scroll to top"
          title="Scroll to top"
        >
          <HiChevronUp className="text-3xl" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
