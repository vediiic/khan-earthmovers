import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

const reviews = [
  {
    name: "Abdul Rahman",
    location: "Kozhikode",
    review:
      "Excellent service and well-maintained machinery. The operator was experienced and completed the work on time.",
  },
  {
    name: "Shafi K.",
    location: "Malappuram",
    review:
      "Very responsive team and fair pricing. The JCB arrived on schedule and performed flawlessly.",
  },
  {
    name: "Niyas P.",
    location: "Kannur",
    review:
      "Reliable equipment and professional support every time. Highly recommended for earthmoving projects.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-zinc-950 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-yellow-400">
            CUSTOMER REVIEWS
          </p>
          <h2 className="text-4xl font-bold text-white">What Our Customers Say</h2>
          <div className="mt-5 flex items-center justify-center gap-2 text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} aria-hidden="true" focusable="false" />
            ))}
            <span className="ml-2 font-semibold text-white">4.9 / 5 Average Rating</span>
          </div>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              aria-label={`Customer review from ${review.name}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="rounded-3xl border border-white/10 bg-black/30 p-8 backdrop-blur-xl transition-all duration-300 hover:border-yellow-400 hover:shadow-[0_20px_50px_rgba(251,191,36,0.15)]"
            >
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-yellow-400 text-lg font-bold text-black">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-white">{review.name}</h3>
                  <p className="text-sm text-gray-400">{review.location}</p>
                </div>
              </div>

              <div className="mb-5 flex gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} size={14} aria-hidden="true" focusable="false" />
                ))}
              </div>

              <p className="leading-8 text-gray-300">“{review.review}”</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}