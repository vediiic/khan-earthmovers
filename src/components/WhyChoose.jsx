import { motion } from "framer-motion";

function WhyChoose() {
  const features = [
    {
      title: "20+ Years Experience",
      description: "Providing reliable earthmoving equipment rentals since 2006.",
    },
    {
      title: "Quality Equipment",
      description: "Well-maintained machines ready for demanding construction projects.",
    },
    {
      title: "Experienced Operators",
      description: "Skilled operators available to ensure safe and efficient work.",
    },
    {
      title: "Trusted Service",
      description: "Serving Kozhikode, Malappuram and Kannur with dependable support.",
    },
  ];

  return (
    <motion.section
      id="about"
      className="bg-zinc-900 py-20 px-6"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-yellow-400 mb-4">
          Why Choose KHAN Earthmovers?
        </h2>

        <p className="text-center text-gray-400 max-w-2xl mx-auto mb-14">
          We provide reliable machinery, experienced operators and dependable
          service for projects of every size.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="bg-zinc-800 rounded-2xl p-6 border border-yellow-500/20 hover:border-yellow-400 transition"
            >
              <h3 className="text-xl font-semibold text-yellow-300 mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-300">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

export default WhyChoose;