import React from "react";
import { motion, animate, useMotionValue, useTransform, useInView } from "framer-motion";
import { FaAward, FaTools, FaHeadset, FaMapMarkerAlt } from "react-icons/fa";

const stats = [
  {
    icon: FaAward,
    number: 20,
    suffix: "+",
    label: "Years Experience",
  },
  {
    icon: FaTools,
    number: 1000,
    suffix: "+",
    label: "Projects Completed",
  },
  {
    icon: FaHeadset,
    number: 24,
    suffix: "/7",
    label: "Customer Support",
  },
  {
    icon: FaMapMarkerAlt,
    number: 3,
    suffix: "",
    label: "Districts Served",
  },
];

function AnimatedNumber({ value, suffix }) {
  const ref = React.useRef(null);
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) => Math.floor(latest));
  const isInView = useInView(ref, { once: true });

  React.useEffect(() => {
    if (!isInView) return;
    const controls = animate(motionValue, value, { duration: 2 });
    return controls.stop;
  }, [isInView, motionValue, value]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

function Stats() {
  return (
    <section className="bg-zinc-950 py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <p className="text-center text-sm font-semibold tracking-[0.3em] text-yellow-400">
          OUR ACHIEVEMENTS
        </p>

        <h2 className="mt-3 text-center text-4xl font-bold text-white">
          Trusted Across Kerala
        </h2>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="rounded-3xl border border-white/10 bg-black/30 p-8 text-center backdrop-blur-xl transition-all duration-300 hover:border-yellow-400"
            >
              <stat.icon
                className="mx-auto mb-6 text-5xl text-yellow-400"
                aria-hidden="true"
                focusable="false"
              />

              <p
                className="text-5xl font-black text-white"
                aria-label={`${stat.number}${stat.suffix} ${stat.label}`}
                role="text"
              >
                <AnimatedNumber value={stat.number} suffix={stat.suffix} />
              </p>

              <p className="mt-4 text-gray-300">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;