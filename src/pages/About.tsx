import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { 
  Target, 
  Eye, 
  Award, 
  Users, 
  Building2, 
  Briefcase,
  CheckCircle2
} from "lucide-react";

const values = [
  {
    icon: Award,
    title: "Quality Excellence",
    description: "Committed to delivering the highest standards in every project we undertake.",
  },
  {
    icon: Users,
    title: "Client Focus",
    description: "Building lasting relationships through trust, transparency, and exceptional service.",
  },
  {
    icon: Target,
    title: "Innovation",
    description: "Embracing modern techniques and technologies to deliver better results.",
  },
  {
    icon: Building2,
    title: "Integrity",
    description: "Operating with honesty and ethical practices in all our business dealings.",
  },
];

const associatedCompanies = [
  {
    name: "Lord SaiYash Associates",
    description: "Strategic partnership for comprehensive project solutions and consulting services.",
  },
  {
    name: "Lord SaiYash Agro & Food Products LLP",
    description: "Diversified business venture in agricultural and food processing sector.",
  },
];

export default function About() {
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
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">About Us</span>
            <h1 className="heading-primary text-primary-foreground mt-2 mb-6">
              Building Excellence Since 2013
            </h1>
            <p className="text-primary-foreground/80 text-lg">
              Sai Yash Enterprises is a progressive company with a vision to lead 
              in building services, providing quality infrastructure and construction 
              solutions across Maharashtra and beyond.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">Our Story</span>
              <h2 className="heading-secondary text-foreground mt-2 mb-6">
                A Legacy of Quality & Trust
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Established in 2013, Sai Yash Enterprises has grown from a small 
                  construction firm to a comprehensive building services company serving 
                  major corporations and government projects across India.
                </p>
                <p>
                  Under the visionary leadership of <strong className="text-foreground">Mr. Vinod Goroba Samudre</strong>, 
                  our proprietor, we have successfully delivered over 500 projects spanning 
                  interior design, telecom infrastructure, road development, and more.
                </p>
                <p>
                  Our commitment to quality, timely delivery, and customer satisfaction 
                  has earned us the trust of leading organizations including Reliance, 
                  TATA, Ashoka Buildcon, and several government departments.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-secondary rounded-2xl p-8"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="h-16 w-16 rounded-full bg-accent flex items-center justify-center">
                  <Briefcase className="h-8 w-8 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-foreground">
                    Vinod Goroba Samudre
                  </h3>
                  <p className="text-muted-foreground">Proprietor & Founder</p>
                </div>
              </div>
              <p className="text-muted-foreground italic">
                "Our vision is to be the most trusted partner in construction and 
                infrastructure development, delivering excellence in every project 
                while maintaining the highest standards of quality and integrity."
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-background rounded-xl p-8 border shadow-sm"
            >
              <div className="h-14 w-14 rounded-lg bg-accent/10 flex items-center justify-center mb-6">
                <Eye className="h-7 w-7 text-accent" />
              </div>
              <h3 className="font-display font-bold text-xl text-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground">
                To be the leading construction and infrastructure company in India, 
                recognized for our commitment to quality, innovation, and sustainable 
                development practices that create lasting value for our clients and communities.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-background rounded-xl p-8 border shadow-sm"
            >
              <div className="h-14 w-14 rounded-lg bg-accent/10 flex items-center justify-center mb-6">
                <Target className="h-7 w-7 text-accent" />
              </div>
              <h3 className="font-display font-bold text-xl text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground">
                To deliver exceptional construction and infrastructure solutions through 
                professional expertise, innovative approaches, and unwavering commitment 
                to quality, safety, and customer satisfaction in every project we undertake.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Our Values</span>
            <h2 className="heading-secondary text-foreground mt-2 mb-4">
              What Drives Us
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our core values guide every decision we make and every project we deliver.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-xl p-6 border shadow-sm text-center card-hover"
              >
                <div className="h-14 w-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-7 w-7 text-accent" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2 text-foreground">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Associated Companies */}
      <section className="section-padding bg-primary">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Our Network</span>
            <h2 className="heading-secondary text-primary-foreground mt-2 mb-4">
              Associated Companies
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {associatedCompanies.map((company, index) => (
              <motion.div
                key={company.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6 border border-primary-foreground/20"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-display font-semibold text-lg text-primary-foreground mb-2">
                      {company.name}
                    </h3>
                    <p className="text-primary-foreground/70 text-sm">
                      {company.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Certifications</span>
            <h2 className="heading-secondary text-foreground mt-2 mb-4">
              Our Credentials
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "GST Number", value: "27AJFPS3757G1ZU" },
              { label: "PAN Number", value: "AJFPS3757G" },
              { label: "Udyam Registration", value: "MH-19-0090054" },
              { label: "Established", value: "2013" },
            ].map((cert, index) => (
              <motion.div
                key={cert.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-secondary rounded-lg p-4 text-center"
              >
                <p className="text-sm text-muted-foreground mb-1">{cert.label}</p>
                <p className="font-semibold text-foreground">{cert.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
