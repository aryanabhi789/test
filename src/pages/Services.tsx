import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { 
  PaintBucket, 
  Truck, 
  Radio, 
  Cable, 
  Construction, 
  Zap,
  Wifi,
  Building2,
  Shovel,
  Wrench,
  HardHat,
  Layers,
  Shield,
  ArrowRight
} from "lucide-react";

const services = [
  {
    icon: PaintBucket,
    title: "Interior Designing, Consulting & Execution",
    description: "Complete interior design solutions from concept to execution. We transform spaces with modern aesthetics, functional layouts, and premium finishes for residential, commercial, and retail environments.",
    features: ["Space Planning", "3D Visualization", "Material Selection", "Project Execution"],
  },
  {
    icon: Truck,
    title: "Earthmoving Services",
    description: "Professional earthmoving and excavation services equipped with modern machinery for construction sites, land clearing, grading, and site preparation projects.",
    features: ["Excavation", "Land Clearing", "Grading", "Site Preparation"],
  },
  {
    icon: Radio,
    title: "Telecom Tower Work",
    description: "End-to-end telecom tower installation, maintenance, and management services. We ensure optimal network coverage and reliability for major telecom operators.",
    features: ["Tower Installation", "Maintenance", "Equipment Mounting", "Site Survey"],
  },
  {
    icon: Cable,
    title: "OFC Laying Work",
    description: "Over 1650+ KM of optical fiber cable laying experience across major routes. We provide complete OFC infrastructure solutions from planning to commissioning.",
    features: ["Route Survey", "Trenching", "Cable Laying", "Splicing & Testing"],
  },
  {
    icon: Construction,
    title: "Road Development & Restoration Work",
    description: "Comprehensive road construction and restoration services including new road development, resurfacing, and repair work for urban and rural infrastructure.",
    features: ["New Construction", "Resurfacing", "Repairs", "Drainage Systems"],
  },
  {
    icon: Shovel,
    title: "Land Development",
    description: "Complete land development solutions including site preparation, grading, drainage installation, and infrastructure development for residential and commercial plots.",
    features: ["Site Preparation", "Grading", "Utilities", "Landscaping"],
  },
  {
    icon: Wifi,
    title: "WiFi Installation",
    description: "Professional WiFi network installation and configuration for commercial spaces, offices, and public areas with comprehensive coverage and security solutions.",
    features: ["Network Planning", "Equipment Installation", "Configuration", "Support"],
  },
  {
    icon: Zap,
    title: "Electrical Work",
    description: "Complete electrical installation and maintenance services for residential, commercial, and industrial projects with focus on safety and efficiency.",
    features: ["Wiring", "Panel Installation", "Lighting", "Safety Systems"],
  },
  {
    icon: Building2,
    title: "Construction Services",
    description: "Full-scale construction services for commercial and residential buildings, from foundation to finishing with quality materials and expert craftsmanship.",
    features: ["Building Construction", "Renovation", "Expansion", "Finishing"],
  },
  {
    icon: Wrench,
    title: "Maintenance & AMC",
    description: "Annual maintenance contracts and regular maintenance services for infrastructure, ensuring optimal performance and longevity of installations.",
    features: ["Preventive Maintenance", "Repairs", "Inspections", "Emergency Support"],
  },
  {
    icon: HardHat,
    title: "Civil Works",
    description: "Comprehensive civil engineering works including structural construction, concrete works, and foundation laying for all types of projects.",
    features: ["Structural Work", "Concrete", "Foundation", "Finishing"],
  },
  {
    icon: Layers,
    title: "Duct Laying Work",
    description: "Underground duct laying services for telecom and utility infrastructure with precision and compliance to industry standards.",
    features: ["Route Planning", "Trenching", "Duct Installation", "Backfilling"],
  },
  {
    icon: Shield,
    title: "Project Management",
    description: "Professional project management services ensuring timely delivery, quality control, and cost-effective execution of all project types.",
    features: ["Planning", "Coordination", "Quality Control", "Delivery"],
  },
];

export default function Services() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-primary py-20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Our Services</span>
            <h1 className="heading-primary text-primary-foreground mt-2 mb-6">
              Comprehensive Building Solutions
            </h1>
            <p className="text-primary-foreground/80 text-lg">
              From interior design to infrastructure development, we offer a complete 
              range of construction and building services tailored to your needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 6) * 0.1 }}
                className="group bg-card rounded-xl p-6 border shadow-sm card-hover"
              >
                <div className="h-14 w-14 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent transition-colors">
                  <service.icon className="h-7 w-7 text-accent group-hover:text-accent-foreground transition-colors" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-3 text-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-xs bg-secondary px-2 py-1 rounded text-muted-foreground"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-accent">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="heading-secondary text-accent-foreground mb-4">
              Need a Custom Solution?
            </h2>
            <p className="text-accent-foreground/80 max-w-2xl mx-auto mb-8 text-lg">
              We understand that every project is unique. Contact us to discuss 
              your specific requirements and get a tailored solution.
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-navy-light text-primary-foreground">
              <Link to="/contact">
                Get a Free Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
