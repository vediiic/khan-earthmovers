import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Button from "./ui/Button";

const equipment = [
  {
    name: "JCB 3DX",
    brand: "JCB",
    image: "/images/equipment/jcb-3dx.webp",
    operator: true,
    available: true,
    description:
      "Reliable backhoe loader for excavation and construction work.",
    whatsappMessage:
      "Hello, I'm interested in renting the JCB 3DX. Please share the availability and pricing.",
  },
  {
    name: "Excavator",
    brand: "Tata Hitachi",
    image: "/images/equipment/excavator.webp",
    operator: true,
    available: true,
    description:
      "Heavy-duty excavator for earthmoving and site development.",
    whatsappMessage:
      "Hello, I'm interested in renting the Tata Hitachi Excavator. Please share the availability and pricing.",
  },
  {
    name: "Tipper",
    brand: "Mahindra Loadking",
    image: "/images/equipment/tipper.webp",
    operator: true,
    available: true,
    description:
      "Ideal for transporting soil, sand and construction materials.",
    whatsappMessage:
      "Hello, I'm interested in renting the Mahindra Loadking Tipper. Please share the availability and pricing.",
  },
];

function Equipment() {
  const [selectedMachine, setSelectedMachine] = useState(null);

  return (
    <motion.section
      id="equipment"
      className="bg-zinc-950 py-24 px-6"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      <div className="mx-auto max-w-7xl">
        <p className="mb-3 text-center text-sm font-semibold tracking-[0.3em] text-yellow-400">
          OUR EQUIPMENT
        </p>

        <h2 className="mb-14 text-center text-4xl font-bold text-white">
          Machines Ready for Every Job
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {equipment.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-500 hover:border-yellow-400 hover:shadow-[0_20px_50px_rgba(251,191,36,0.18)]"
            >
              <div className="relative h-56 overflow-hidden bg-zinc-900">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={600}
                  onClick={() => setSelectedMachine(item)}
                  className="h-full w-full cursor-pointer object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

                <div className="absolute bottom-4 left-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-yellow-400">
                    {item.brand}
                  </p>

                  <h3 className="text-2xl font-bold text-white">
                    {item.name}
                  </h3>
                </div>
              </div>

              <div className="p-6">
                <div className="mt-2 flex flex-wrap gap-2">
                  {item.operator && (
                    <span className="rounded-full border border-yellow-400/30 bg-yellow-400/15 px-3 py-1 text-xs font-semibold text-yellow-300">
                      Operator Included
                    </span>
                  )}

                  {item.available && (
                    <span className="rounded-full border border-green-500/30 bg-green-500/15 px-3 py-1 text-xs font-semibold text-green-300">
                      Available
                    </span>
                  )}
                </div>

                <p className="mt-5 text-gray-300 leading-7">
                  {item.description}
                </p>

                <div className="mt-8 flex gap-3">
                  <a
                    href={`https://wa.me/919778762695x?text=${encodeURIComponent(
                      item.whatsappMessage
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Request a quote for ${item.name} on WhatsApp`}
                    title={`Request a quote for ${item.name}`}
                  >
                    <Button>Request Quote</Button>
                  </a>

                  <a
                    href="https://wa.me/919847123332"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-green-400 hover:bg-green-500/20 hover:text-green-300"
                    aria-label={`Chat about ${item.name} on WhatsApp`}
                    title="WhatsApp"
                  >
                    WhatsApp
                  </a>

                  <button
                    onClick={() => setSelectedMachine(item)}
                    className="rounded-xl border border-yellow-400/30 bg-yellow-400/10 px-5 py-3 text-sm font-semibold text-yellow-400 transition-all duration-300 hover:bg-yellow-400 hover:text-black"
                    aria-label={`View details for ${item.name}`}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedMachine && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-4xl rounded-3xl border border-white/10 bg-zinc-900/95 p-8"
            >
              <button
                onClick={() => setSelectedMachine(null)}
                className="absolute right-5 top-5 h-10 w-10 rounded-full bg-yellow-400 text-xl font-bold text-black"
                aria-label="Close equipment details"
                title="Close"
              >
                ×
              </button>

              <div className="grid gap-8 md:grid-cols-2">
                <img
                  src={selectedMachine.image}
                  alt={selectedMachine.name}
                  loading="eager"
                  decoding="async"
                  width={800}
                  height={600}
                  className="h-80 w-full rounded-2xl object-cover"
                />

                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-400">
                    {selectedMachine.brand}
                  </p>
                  <h2 className="mt-2 text-4xl font-bold text-white">
                    {selectedMachine.name}
                  </h2>
                  <p className="mt-6 leading-8 text-gray-300">
                    {selectedMachine.description}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href="tel:+919847123332"
                      aria-label={`Call about ${selectedMachine.name}`}
                    >
                      <Button>Call Now</Button>
                    </a>
                    <a
                      href={`https://wa.me/919847123332?text=${encodeURIComponent(selectedMachine.whatsappMessage)}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Get a WhatsApp quote for ${selectedMachine.name}`}
                      title="Get Quote"
                    >
                      <Button>Get Quote</Button>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}

export default Equipment;