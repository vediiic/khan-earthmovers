import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-5 left-1/2 z-50 w-[95%] max-w-7xl -translate-x-1/2 rounded-2xl border border-white/10 bg-gradient-to-b from-black/80 to-zinc-900/70 backdrop-blur-2xl shadow-[0_15px_50px_rgba(0,0,0,0.45)]"
      >
      <div className="grid grid-cols-[280px_1fr_auto] items-center gap-8 px-8 py-3">
        <a href="#home" className="flex items-center justify-start">
          <img
            src="/images/logo/logo-horizontal.webp"
            alt="KHAN Earthmovers"
            width={420}
            height={110}
            className="h-16 w-auto max-w-[260px] object-contain transition-transform duration-300 hover:scale-105"
          />
        </a>

        <div className="hidden lg:flex items-center justify-center gap-10 text-white/80 font-medium">
          <a href="#home" className="hover:text-yellow-400 transition-colors">Home</a>
          <a href="#about" className="hover:text-yellow-400 transition-colors">About</a>
          <a href="#equipment" className="hover:text-yellow-400 transition-colors">Equipment</a>
          <a href="#services" className="hover:text-yellow-400 transition-colors">Services</a>
          <a href="#gallery" className="hover:text-yellow-400 transition-colors">Gallery</a>
          <a href="#contact" className="hover:text-yellow-400 transition-colors">Contact</a>
        </div>

        <a
          href="https://wa.me/919847123332?text=Hello%2C%20I'm%20interested%20in%20renting%20earthmoving%20equipment.%20Please%20share%20a%20quotation."
          target="_blank"
          rel="noreferrer"
          className="hidden lg:inline-flex justify-self-end rounded-xl bg-yellow-400 px-6 py-3 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-yellow-300"
        >
          Get a Quote
        </a>

        <button
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation menu"
          title="Open menu"
          className="justify-self-end rounded-xl border border-white/20 p-3 text-white lg:hidden"
        >
          <HiMenuAlt3 className="text-2xl" aria-hidden="true" />
        </button>
      </div>

    </motion.nav>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex items-center justify-end bg-black/30 backdrop-blur-xl"
          >
            <div className="m-4 flex h-[calc(100%-2rem)] w-[340px] max-w-[90vw] flex-col rounded-[32px] border border-white/10 bg-gradient-to-b from-black/80 to-zinc-900/70 p-8 shadow-[0_30px_80px_rgba(0,0,0,0.6)] backdrop-blur-3xl">
              <div className="mb-8 flex min-h-[88px] items-center justify-between rounded-2xl border border-white/10 bg-gradient-to-b from-black/70 to-zinc-900/60 px-5 py-4 backdrop-blur-2xl">
                <img
                  src="/images/logo/logo-horizontal.webp"
                  alt="KHAN Earthmovers"
                  width={320}
                  height={84}
                  className="h-12 w-auto max-w-[180px] object-contain"
                />
                <button
                  onClick={closeMenu}
                  aria-label="Close navigation menu"
                  title="Close menu"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-black/50 text-white transition duration-300 hover:bg-black/70"
                >
                  <HiX className="text-3xl" aria-hidden="true" />
                </button>
              </div>
              <div className="flex flex-1 flex-col justify-center gap-4">
                <a
                  href="#home"
                  onClick={closeMenu}
                  className="w-full rounded-2xl border border-white/10 bg-black/60 px-6 py-4 text-center text-xl font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:translate-x-2 hover:border-yellow-400/50 hover:bg-black/80 hover:text-yellow-400"
                >
                  Home
                </a>
                <a
                  href="#about"
                  onClick={closeMenu}
                  className="w-full rounded-2xl border border-white/10 bg-black/60 px-6 py-4 text-center text-xl font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:translate-x-2 hover:border-yellow-400/50 hover:bg-black/80 hover:text-yellow-400"
                >
                  About
                </a>
                <a
                  href="#equipment"
                  onClick={closeMenu}
                  className="w-full rounded-2xl border border-white/10 bg-black/60 px-6 py-4 text-center text-xl font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:translate-x-2 hover:border-yellow-400/50 hover:bg-black/80 hover:text-yellow-400"
                >
                  Equipment
                </a>
                <a
                  href="#services"
                  onClick={closeMenu}
                  className="w-full rounded-2xl border border-white/10 bg-black/60 px-6 py-4 text-center text-xl font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:translate-x-2 hover:border-yellow-400/50 hover:bg-black/80 hover:text-yellow-400"
                >
                  Services
                </a>
                <a
                  href="#gallery"
                  onClick={closeMenu}
                  className="w-full rounded-2xl border border-white/10 bg-black/60 px-6 py-4 text-center text-xl font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:translate-x-2 hover:border-yellow-400/50 hover:bg-black/80 hover:text-yellow-400"
                >
                  Gallery
                </a>
                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="w-full rounded-2xl border border-white/10 bg-black/60 px-6 py-4 text-center text-xl font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:translate-x-2 hover:border-yellow-400/50 hover:bg-black/80 hover:text-yellow-400"
                >
                  Contact
                </a>
              </div>
              <a
                href="https://wa.me/919847123332?text=Hello%2C%20I'm%20interested%20in%20renting%20earthmoving%20equipment.%20Please%20share%20a%20quotation."
                target="_blank"
                rel="noreferrer"
                className="mt-6 rounded-2xl bg-yellow-400 px-6 py-4 text-center font-bold text-black shadow-lg transition-transform duration-300 hover:scale-[1.02]"
              >
                Get a Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;