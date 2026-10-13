import { motion } from "framer-motion";
import { ArrowUpRight, Braces, LayoutPanelTop, PanelsTopLeft, Waypoints } from "lucide-react";

const services = [
  {
    number: "01",
    icon: <PanelsTopLeft />,
    title: "Frontend development",
    text: "Responsive web interfaces built with React, JavaScript, HTML, and CSS.",
  },
  {
    number: "02",
    icon: <LayoutPanelTop />,
    title: "Interface implementation",
    text: "Clean layouts that keep content clear and interactions intuitive.",
  },
  {
    number: "03",
    icon: <Waypoints />,
    title: "API-connected UI",
    text: "Connecting user-facing experiences to REST APIs with clear loading and error states.",
  },
  {
    number: "04",
    icon: <Braces />,
    title: "Reusable components",
    text: "Reusable React components and Tailwind styling for consistent, maintainable UI.",
  },
];

const Services = () => (
  <section className="services-section section-pad" id="services">
    <div className="section-wrap">
      <div className="section-heading services-heading">
        <span className="section-kicker"><i /> WHAT I CAN HELP WITH</span>
        <h2>From first sketch<br />to <span>finished screen.</span></h2>
      </div>
      <div className="services-grid">
        {services.map((service, index) => (
          <motion.article
            className="service-card"
            key={service.number}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: index * 0.07 }}
            whileHover={{ y: -5 }}
          >
            <div className="service-card-top"><span>{service.number}</span><span className="service-icon">{service.icon}</span></div>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
            <a href="#contact" aria-label={`Discuss ${service.title}`}><ArrowUpRight size={17} /></a>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
