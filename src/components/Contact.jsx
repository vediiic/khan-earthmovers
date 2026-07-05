import { motion } from "framer-motion";
import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaInstagram } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="bg-zinc-900 py-24 px-6">
      <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-2">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <img
            src="/logo/logo.webp"
            alt="KHAN Earthmovers"
            width={420}
            height={110}
            loading="lazy"
            decoding="async"
            className="mb-8 h-28 w-auto"
          />
          <p className="text-sm font-semibold tracking-[0.3em] text-yellow-400">
            CONTACT US
          </p>

          <h2 className="mt-3 text-5xl font-bold text-white">
            Get a Free Quote
          </h2>

          <p className="mt-6 text-gray-300 leading-8">
            Looking for reliable earthmoving equipment in Kerala? KHAN Earthmovers has been delivering dependable machinery and experienced operators since 2006. Contact us today for a fast, competitive quotation.
          </p>

          <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-green-500/30 bg-green-500/10 px-5 py-2 text-green-400 backdrop-blur-xl">
            <span className="h-2.5 w-2.5 rounded-full bg-green-400 animate-pulse"></span>
            Contact Hours: 8:00 AM – 9:00 PM
          </div>

          <div className="mt-10 space-y-6">

            <a
              href="tel:+919847123332"
              aria-label="Call Khan Earthmovers on +91 9847123332"
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/30 px-5 py-4 text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:bg-black/50"
            >
              <FaPhoneAlt aria-hidden="true" className="text-yellow-400 text-xl" />
              +91 9847123332
            </a>

            <a
              href="tel:+917788919192"
              aria-label="Call Khan Earthmovers on +91 7788919192"
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/30 px-5 py-4 text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:bg-black/50"
            >
              <FaPhoneAlt aria-hidden="true" className="text-yellow-400 text-xl" />
              +91 7788919192
            </a>

            <a
              href="https://wa.me/919847123332"
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with Khan Earthmovers on WhatsApp"
              title="Chat on WhatsApp"
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/30 px-5 py-4 text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:bg-black/50"
            >
              <FaWhatsapp aria-hidden="true" className="text-green-400 text-2xl" />
              WhatsApp Us
            </a>

            <a
              href="https://www.instagram.com/sumukhanmk/"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit Khan Earthmovers on Instagram"
              title="Instagram"
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/30 px-5 py-4 text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-pink-500 hover:bg-black/50"
            >
              <FaInstagram aria-hidden="true" className="text-pink-500 text-2xl" />
              @sumukhanmk
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/30 px-5 py-4 text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:bg-black/50">
              <FaEnvelope aria-hidden="true" className="text-yellow-400 text-xl" />
              sumukkhansumukhannaminda@gmail.com
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/30 px-5 py-4 text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:bg-black/50">
              <FaMapMarkerAlt aria-hidden="true" className="text-yellow-400 text-xl" />
              Kozhikode • Malappuram • Kannur
            </div>

          </div>
        </motion.div>

        {/* Right Side */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-3xl border border-white/10 bg-black/30 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3910.9235076303767!2d75.82870187505127!3d11.41309808877705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTHCsDI0JzQ3LjIiTiA3NcKwNDknNTIuNiJF!5e0!3m2!1sen!2sin!4v1782900194272!5m2!1sen!2sin"
              title="Khan Earthmovers Location"
              width="100%"
              height="420"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="h-[420px] w-full"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="rounded-3xl border border-white/10 bg-black/30 p-8 backdrop-blur-xl"
          >
            <h3 className="text-2xl font-bold text-white">Visit Our Location</h3>
            <p className="mt-3 text-gray-300">
              KHAN Earthmovers proudly serves Kozhikode, Malappuram and Kannur with reliable earthmoving equipment and experienced operators.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <a
                href="tel:+919847123332"
                className="rounded-2xl bg-yellow-400 px-5 py-4 text-center font-bold text-black transition hover:bg-yellow-300"
              >
                📞 Call Now
              </a>

              <a
                href="https://wa.me/919847123332"
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl bg-green-600 px-5 py-4 text-center font-bold text-white transition hover:bg-green-500"
              >
                💬 WhatsApp
              </a>

              <a
                href="https://www.instagram.com/sumukhanmk/"
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl bg-gradient-to-r from-pink-500 via-fuchsia-500 to-orange-400 px-5 py-4 text-center font-bold text-white transition hover:opacity-90"
              >
                📷 Instagram
              </a>

              <a
                href="https://maps.google.com/?q=11.413098,75.831277"
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-center font-semibold text-white transition hover:border-yellow-400 hover:text-yellow-400"
              >
                📍 Get Directions
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-300">Kozhikode</span>
              <span className="rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-300">Malappuram</span>
              <span className="rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-300">Kannur</span>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}

export default Contact;