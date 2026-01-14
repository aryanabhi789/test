import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { 
  Building2, 
  Store, 
  Radio, 
  Cable,
  MapPin,
  Calendar,
  CheckCircle2
} from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  { id: "all", label: "All Projects" },
  { id: "retail", label: "Retail & Malls" },
  { id: "telecom", label: "Telecom" },
  { id: "infrastructure", label: "Infrastructure" },
];

const projects = [
  {
    id: 1,
    title: "Reliance Smart Bazaar",
    category: "retail",
    location: "Multiple Locations, Maharashtra",
    description: "Interior designing and execution for Reliance Smart Bazaar outlets across Maharashtra.",
    icon: Store,
    status: "Completed",
    year: "2023",
  },
  {
    id: 2,
    title: "Reliance Digital Stores",
    category: "retail",
    location: "Nashik, Maharashtra",
    description: "Complete interior design and fit-out work for Reliance Digital retail stores.",
    icon: Store,
    status: "Completed",
    year: "2023",
  },
  {
    id: 3,
    title: "Trends Retail Outlets",
    category: "retail",
    location: "Maharashtra",
    description: "Interior designing and execution for Trends fashion retail stores.",
    icon: Store,
    status: "Completed",
    year: "2022",
  },
  {
    id: 4,
    title: "OFC Laying - Boisar to Dahanu",
    category: "telecom",
    location: "Boisar - Dahanu, Maharashtra",
    description: "Optical fiber cable laying work spanning the Boisar to Dahanu route for BharatNet project.",
    icon: Cable,
    status: "Completed",
    year: "2022",
  },
  {
    id: 5,
    title: "OFC Network - Jalgaon District",
    category: "telecom",
    location: "Jalgaon, Maharashtra",
    description: "Comprehensive OFC network installation covering multiple villages in Jalgaon district.",
    icon: Cable,
    status: "Completed",
    year: "2021",
  },
  {
    id: 6,
    title: "Telecom Tower Installation",
    category: "telecom",
    location: "Various Locations",
    description: "Installation and maintenance of telecom towers for Indus Towers across multiple sites.",
    icon: Radio,
    status: "Ongoing",
    year: "2023",
  },
  {
    id: 7,
    title: "Road Restoration Project",
    category: "infrastructure",
    location: "Nashik District",
    description: "Road restoration and development work post OFC laying in Nashik district.",
    icon: Building2,
    status: "Completed",
    year: "2023",
  },
  {
    id: 8,
    title: "CITIL Telecom Infrastructure",
    category: "telecom",
    location: "Maharashtra",
    description: "Telecom infrastructure development and maintenance work for CITIL.",
    icon: Radio,
    status: "Completed",
    year: "2022",
  },
  {
    id: 9,
    title: "RailTel OFC Project",
    category: "telecom",
    location: "Railway Routes, Maharashtra",
    description: "Optical fiber cable laying work along railway routes for RailTel Corporation.",
    icon: Cable,
    status: "Completed",
    year: "2021",
  },
];

const ofcRoutes = [
  { route: "Boisar - Dahanu", km: "55 KM", client: "BharatNet" },
  { route: "Jalgaon District", km: "200 KM", client: "Sterlite" },
  { route: "Nashik - Ahmednagar", km: "150 KM", client: "RailTel" },
  { route: "Dhule - Nandurbar", km: "180 KM", client: "TCIL" },
  { route: "Aurangabad Region", km: "300 KM", client: "BharatNet" },
  { route: "Nanded District", km: "250 KM", client: "Sterlite" },
  { route: "Parbhani - Latur", km: "180 KM", client: "CITIL" },
  { route: "Other Routes", km: "335 KM", client: "Various" },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects = activeCategory === "all" 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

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
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Our Portfolio</span>
            <h1 className="heading-primary text-primary-foreground mt-2 mb-6">
              Projects That Define Excellence
            </h1>
            <p className="text-primary-foreground/80 text-lg">
              Explore our diverse portfolio of completed and ongoing projects across 
              retail, telecom, and infrastructure sectors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Project Gallery */}
      <section className="section-padding">
        <div className="container-custom">
          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap justify-center gap-2 mb-12"
          >
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-medium transition-colors",
                  activeCategory === category.id
                    ? "bg-accent text-accent-foreground"
                    : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                )}
              >
                {category.label}
              </button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="group bg-card rounded-xl overflow-hidden border shadow-sm card-hover"
                >
                  {/* Project Image Placeholder */}
                  <div className="h-48 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                    <project.icon className="h-16 w-16 text-accent/50" />
                  </div>
                  
                  {/* Project Details */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className={cn(
                        "text-xs px-2 py-1 rounded",
                        project.status === "Completed" 
                          ? "bg-green-100 text-green-700" 
                          : "bg-orange-100 text-orange-700"
                      )}>
                        {project.status}
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {project.year}
                      </span>
                    </div>
                    <h3 className="font-display font-semibold text-lg mb-2 text-foreground">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-3 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4 text-accent" />
                      <span>{project.location}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* OFC Work Experience */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">OFC Infrastructure</span>
            <h2 className="heading-secondary text-foreground mt-2 mb-4">
              1650+ KM of OFC Network
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our extensive experience in optical fiber cable laying across major routes in Maharashtra.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ofcRoutes.map((route, index) => (
              <motion.div
                key={route.route}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-background rounded-lg p-4 border"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground text-sm">{route.route}</p>
                    <p className="text-accent font-bold">{route.km}</p>
                    <p className="text-xs text-muted-foreground">Client: {route.client}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Projects */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Currently Working</span>
            <h2 className="heading-secondary text-foreground mt-2 mb-4">
              Ongoing Projects
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {["Reliance Smart Bazaar", "Reliance Digital", "Trends Outlets"].map((project, index) => (
              <motion.div
                key={project}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-accent/10 rounded-xl p-6 border border-accent/20 text-center"
              >
                <Store className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                  {project}
                </h3>
                <p className="text-sm text-muted-foreground">
                  Interior Design & Execution
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
