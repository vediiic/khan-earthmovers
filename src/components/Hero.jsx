import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.35,
    },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const badgeVariants = {
  hidden: { opacity: 0, y: -12, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0 overflow-hidden">
        <motion.img
          src="/images/hero-bg.webp"
          alt="Excavator"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover object-center"
          initial={{ scale: 1.02, y: 0 }}
          animate={{ scale: 1.06, y: -8 }}
          transition={{ duration: 16, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/45"></div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 xl:gap-12 px-6 xl:grid-cols-[1.1fr_0.9fr]"
      >
        <motion.div
          variants={fadeUpVariants}
          className="order-1 xl:order-none max-w-lg xl:max-w-xl 2xl:max-w-2xl rounded-3xl border border-white/20 bg-zinc-900/35 p-5 sm:p-7 lg:p-10 shadow-[0_20px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
        >
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="h-full"
          >
          <motion.span
            variants={badgeVariants}
            className="inline-flex items-center gap-2 rounded-full border border-yellow-400/40 bg-yellow-400/10 px-4 py-2 text-sm font-semibold tracking-[0.2em] text-yellow-400"
          >
            TRUSTED SINCE 2006
          </motion.span>

          <motion.div
            variants={badgeVariants}
            className="mt-4 h-1.5 w-32 overflow-hidden rounded-full bg-white/10"
          >
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-400"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              style={{ transformOrigin: "left center" }}
            />
          </motion.div>

          <motion.h1
            variants={fadeUpVariants}
            className="mt-6 mb-10 max-w-[520px] text-white"
          >
            <span className="block mb-3 text-[clamp(2.1rem,3vw,4rem)] font-black uppercase tracking-[0.08em]">
              BUILT FOR
            </span>

            <span
              className="gondens block text-[clamp(3.2rem,6vw,6.2rem)] leading-[0.95] tracking-[0.5px] text-yellow-400"
            >
              TOUGH JOBS
            </span>
          </motion.h1>

          <motion.p variants={fadeUpVariants} className="max-w-lg text-base leading-7 text-gray-200 sm:text-lg sm:leading-8">
            Premium Earthmoving Equipment Rentals across Kozhikode, Malappuram and Kannur. Reliable machinery, experienced operators and dependable service for every project.
          </motion.p>

          <motion.div variants={fadeUpVariants} className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="https://wa.me/919778762695?text=Hello%2C%20I'm%20interested%20in%20renting%20earthmoving%20equipment.%20Please%20share%20a%20quotation."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-2xl bg-yellow-400 px-6 py-4 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-yellow-300"
            >
              Get a Quote
            </a>
            <a
              href="#equipment"
              className="inline-flex items-center justify-center rounded-2xl border border-white/20 bg-white/10 px-6 py-4 font-semibold text-white transition-all duration-300 hover:border-yellow-400 hover:text-yellow-400"
            >
              View Equipment
            </a>
          </motion.div>

          <motion.div variants={fadeUpVariants} className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
              <p
                className="text-3xl font-bold text-yellow-400"
                aria-label="20 plus years of experience"
              >
                20+
              </p>
              <p className="text-sm text-gray-300">Years Experience</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
              <p
                className="text-3xl font-bold text-yellow-400"
                aria-label="1000 plus projects"
              >
                1000+
              </p>
              <p className="text-sm text-gray-300">Projects</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
              <p
                className="text-3xl font-bold text-yellow-400"
                aria-label="24 by 7 support"
              >
                24/7
              </p>
              <p className="text-sm text-gray-300">Support</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
              <p
                className="text-3xl font-bold text-yellow-400"
                aria-label="3 districts served"
              >
                3
              </p>
              <p className="text-sm text-gray-300">Districts</p>
            </div>
          </motion.div>
          </motion.div>
        </motion.div>
        <motion.div variants={fadeUpVariants} className="relative hidden xl:flex items-center justify-center">
          <div className="w-full max-w-[300px] 2xl:max-w-sm rounded-[32px] border border-white/10 bg-zinc-900/35 p-8 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-3xl">
            <div className="mb-6 flex items-center justify-between rounded-3xl border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-yellow-300">
              Premium Glass Card
            </div>
            <div className="space-y-5">
              <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
                <p className="text-3xl font-bold text-yellow-400">🚜 1000+</p>
                <p className="mt-2 text-sm text-white/80">Projects</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
                <p className="text-3xl font-bold text-yellow-400">⭐ 20+</p>
                <p className="mt-2 text-sm text-white/80">Years Experience</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
                <p className="text-3xl font-bold text-white">📍 Kozhikode • Malappuram • Kannur</p>
                <p className="mt-2 text-sm text-white/80">Service Coverage</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero