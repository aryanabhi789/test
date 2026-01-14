import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  PaintBucket, 
  Truck, 
  Radio, 
  Cable, 
  Construction, 
  Zap,
  ArrowRight 
} from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: PaintBucket,
    title: "Interior Designing",
    description: "Complete interior design, consulting, and execution services for residential and commercial spaces.",
  },
  {
    icon: Truck,
    title: "Earthmoving Services",
    description: "Professional earthmoving and excavation services for construction and land development projects.",
  },
  {
    icon: Radio,
    title: "Telecom Tower Work",
    description: "Installation, maintenance, and management of telecom tower infrastructure.",
  },
  {
    icon: Cable,
    title: "OFC Laying Work",
    description: "Over 1650+ KM of optical fiber cable laying experience across major routes.",
  },
  {
    icon: Construction,
    title: "Road Development",
    description: "Road construction, development, and restoration services for infrastructure projects.",
  },
  {
    icon: Zap,
    title: "Electrical Work",
    description: "Comprehensive electrical installation and maintenance services for all project types.",
  },
];

export function ServicesPreview() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">What We Do</span>
          <h2 className="heading-secondary text-foreground mt-2 mb-4">
            Our Core Services
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From interior design to infrastructure development, we provide comprehensive solutions 
            for all your construction and development needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-card rounded-xl p-6 border shadow-sm card-hover"
            >
              <div className="h-14 w-14 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent transition-colors">
                <service.icon className="h-7 w-7 text-accent group-hover:text-accent-foreground transition-colors" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2 text-foreground">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-10"
        >
          <Button asChild size="lg" className="bg-primary hover:bg-navy-light">
            <Link to="/services">
              View All Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
