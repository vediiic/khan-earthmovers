import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href="tel:+919847123332"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-yellow-400 text-black shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-yellow-300"
        aria-label="Call Now"
        title="Call Khan Earthmovers"
      >
        <FaPhoneAlt className="text-xl" aria-hidden="true" />
      </a>

      <a
        href="https://wa.me/919847123332?text=Hello%2C%20I'm%20interested%20in%20your%20earthmoving%20equipment.%20Please%20share%20more%20details."
        target="_blank"
        rel="noreferrer"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-green-600"
        aria-label="Chat with Khan Earthmovers on WhatsApp"
        title="Chat on WhatsApp"
      >
        <FaWhatsapp className="text-2xl" aria-hidden="true" />
      </a>
    </div>
  );
}

export default FloatingWhatsApp;