import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiChevronDown } from "react-icons/hi";

const faqs = [
  {
    question: "Do you provide experienced operators with the equipment?",
    answer:
      "Yes. Skilled and experienced operators are available with our machinery whenever required.",
  },
  {
    question: "Which areas do you serve?",
    answer:
      "We primarily serve Kozhikode, Malappuram, Kannur and nearby regions across North Kerala.",
  },
  {
    question: "Can I rent equipment for a single day?",
    answer:
      "Yes. We offer daily, short-term and long-term rental options depending on your project requirements.",
  },
  {
    question: "How can I request a quotation?",
    answer:
      "You can call us directly, send us a WhatsApp message or use the Get Quote button on the website.",
  },
  {
    question: "What types of equipment are available?",
    answer:
      "We provide earthmoving equipment including JCBs, excavators, tippers and other construction machinery.",
  },
  {
    question: "How quickly can equipment reach my site?",
    answer:
      "Delivery depends on the project location and machine availability. Contact us for the earliest available schedule.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="bg-zinc-950 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-yellow-400">FAQ</p>
          <h2 className="text-4xl font-bold text-white">Frequently Asked Questions</h2>
          <p className="mt-4 text-gray-400">Everything you need to know before renting our equipment.</p>
        </motion.div>

        <div className="space-y-5">
          {faqs.map((faq, index) => {
            const active = open === index;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="overflow-hidden rounded-3xl border border-white/10 bg-black/30 backdrop-blur-xl"
              >
                <button
                  onClick={() => setOpen(active ? -1 : index)}
                  aria-expanded={active}
                  aria-controls={`faq-panel-${index}`}
                  id={`faq-button-${index}`}
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                >
                  <span className="text-lg font-semibold text-white">{faq.question}</span>
                  <HiChevronDown
                    aria-hidden="true"
                    focusable="false"
                    className={`text-2xl text-yellow-400 transition-transform ${active ? "rotate-180" : ""}`}
                  />
                </button>

                <AnimatePresence>
                  {active && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-button-${index}`}
                    >
                      <div className="border-t border-white/10 px-6 py-5 text-gray-300 leading-8">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
