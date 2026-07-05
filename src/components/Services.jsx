import {
  FaTractor,
  FaTruck,
  FaHardHat,
} from "react-icons/fa";
import { MdConstruction } from "react-icons/md";
import { GiForestCamp, GiDigHole } from "react-icons/gi";

const services = [
  {
    icon: FaTractor,
    title: "Excavation",
    description:
      "Professional excavation services for residential, commercial, and infrastructure projects.",
  },
  {
    icon: MdConstruction,
    title: "Site Leveling",
    description:
      "Accurate land leveling and site preparation for smooth construction work.",
  },
  {
    icon: GiForestCamp,
    title: "Land Clearing",
    description:
      "Efficient removal of vegetation, debris, and unwanted obstacles before construction.",
  },
  {
    icon: FaHardHat,
    title: "Foundation Work",
    description:
      "Excavation and groundwork for strong and reliable building foundations.",
  },
  {
    icon: GiDigHole,
    title: "Trenching",
    description:
      "Precision trenching for pipelines, drainage systems, and utility installations.",
  },
  {
    icon: FaTruck,
    title: "Building Material Supply",
    description:
      "Supply and transportation of sand, gravel, soil, and other construction materials.",
  },
];

function Services() {
  return (
    <section id="services" className="bg-zinc-900 py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <p className="text-center text-sm font-semibold tracking-[0.3em] text-yellow-400">
          OUR SERVICES
        </p>

        <h2 className="mt-3 text-center text-4xl font-bold text-white">
          Complete Earthmoving Solutions
        </h2>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              aria-label={service.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-yellow-400"
            >
              <div className="mb-6 text-5xl text-yellow-400">
                <service.icon aria-hidden="true" focusable="false" />
              </div>
              <h3 className="text-2xl font-bold text-white">
                {service.title}
              </h3>
              <p className="mt-4 text-gray-300 leading-8">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;