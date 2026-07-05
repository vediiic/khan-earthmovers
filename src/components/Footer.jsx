import {
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaInstagram,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black px-6 py-16">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-4">
        {/* Company */}
        <div>
          <img
            src="/logo/logo.webp"
            alt="KHAN Earthmovers"
            width={420}
            height={110}
            loading="lazy"
            decoding="async"
            className="mb-6 h-24 w-auto"
          />

          <p className="leading-7 text-gray-400">
            Premium earthmoving equipment rentals across Kozhikode,
            Malappuram and Kannur.
          </p>

          <p className="mt-4 font-semibold text-yellow-400">
            Built for Tough Jobs.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 text-xl font-bold text-white">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li><a href="#">Home</a></li>
            <li><a href="#equipment">Equipment</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="mb-5 text-xl font-bold text-white">
            Services
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li>Excavation</li>
            <li>Site Leveling</li>
            <li>Land Clearing</li>
            <li>Foundation Work</li>
            <li>Building Material Supply</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 text-xl font-bold text-white">
            Contact
          </h3>

          <div className="space-y-4 text-gray-400">
            <a
              href="tel:+919847123332"
              className="flex items-center gap-3 transition-colors hover:text-yellow-400"
              aria-label="Call Khan Earthmovers on +91 9847123332"
              title="Call +91 9847123332"
            >
              <FaPhoneAlt aria-hidden="true" className="text-yellow-400" />
              +91 9847123332
            </a>

            <a
              href="tel:+917788919192"
              className="flex items-center gap-3 transition-colors hover:text-yellow-400"
              aria-label="Call Khan Earthmovers on +91 7788919192"
              title="Call +91 7788919192"
            >
              <FaPhoneAlt aria-hidden="true" className="text-yellow-400" />
              +91 7788919192
            </a>

            <a
              href="mailto:sumukkhansumukhannaminda@gmail.com"
              className="flex items-center gap-3 break-all transition-colors hover:text-yellow-400"
              aria-label="Email Khan Earthmovers"
              title="Send an email"
            >
              <FaEnvelope aria-hidden="true" className="text-yellow-400" />
              sumukkhansumukhannaminda@gmail.com
            </a>

            <a
              href="https://wa.me/919847123332"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 hover:text-green-400"
              aria-label="Chat with Khan Earthmovers on WhatsApp"
              title="Chat on WhatsApp"
            >
              <FaWhatsapp aria-hidden="true" className="text-green-400" />
              WhatsApp
            </a>

            <a
              href="https://www.instagram.com/sumukhanmk/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 transition-colors hover:text-pink-400"
              aria-label="Visit Khan Earthmovers on Instagram"
              title="Instagram"
            >
              <FaInstagram aria-hidden="true" className="text-pink-500" />
              @sumukhanmk
            </a>
          </div>
        </div>
      </div>

      <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-gray-400">
        © 2026 KHAN Earthmovers. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;