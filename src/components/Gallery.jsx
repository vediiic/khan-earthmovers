import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
const gallery = [
  {
    title: "Excavation Project",
    image: "/images/gallery/gallery1.webp",
  },
  {
    title: "Site Leveling",
    image: "/images/gallery/gallery2.webp",
  },
  {
    title: "Road Construction",
    image: "/images/gallery/gallery3.webp",
  },
  {
    title: "Foundation Work",
    image: "/images/gallery/gallery4.webp",
  },
  {
    title: "Earthmoving",
    image: "/images/gallery/gallery5.webp",
  },
  {
    title: "Material Transport",
    image: "/images/gallery/gallery6.webp",
  },
];

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);
  return (
    <section id="gallery" className="bg-zinc-950 py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <p className="text-center text-sm font-semibold tracking-[0.3em] text-yellow-400">
          PROJECT GALLERY
        </p>

        <h2 className="mt-3 text-center text-4xl font-bold text-white">
          Our Recent Work
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item) => (
            <motion.div
              key={item.title}
              className="group cursor-pointer overflow-hidden rounded-3xl"
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelectedImage(item)}
              role="button"
              tabIndex={0}
              aria-label={item.title}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedImage(item);
                }
              }}
            >
              <div className="relative h-80">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={600}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>

                <h3 className="absolute bottom-6 left-6 text-2xl font-bold text-white">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.img
              src={selectedImage.image}
              alt={selectedImage.title}
              loading="eager"
              decoding="async"
              width={1200}
              height={900}
              className="max-h-[90vh] max-w-[90vw] rounded-3xl object-contain"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            />

            <button
              onClick={() => setSelectedImage(null)}
              className="absolute right-6 top-6 rounded-full bg-white/10 px-4 py-2 text-2xl text-white backdrop-blur hover:bg-white/20"
              aria-label="Close gallery image"
              title="Close"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Gallery;