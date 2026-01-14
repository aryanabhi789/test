import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Hammer } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-primary">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/80" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-primary-foreground"
          >
            <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/30 rounded-full px-4 py-2 mb-6">
              <Building2 className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-accent">Established Since 2013</span>
            </div>

            <h1 className="heading-primary text-primary-foreground mb-6">
              We Build Your{" "}
              <span className="text-accent">Future</span>
            </h1>

            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 leading-relaxed max-w-xl">
              A progressive company with a vision to lead in building services. 
              From interior design to infrastructure development, we deliver excellence in every project.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-accent hover:bg-orange-dark text-accent-foreground">
                <Link to="/contact">
                  Get a Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Link to="/projects">
                  View Our Work
                </Link>
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-6 mt-10 pt-8 border-t border-primary-foreground/10">
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center">
                  <Hammer className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-sm">GST Registered</p>
                  <p className="text-xs text-primary-foreground/60">27AJFPS3757G1ZU</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center">
                  <Building2 className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-sm">MSME Certified</p>
                  <p className="text-xs text-primary-foreground/60">Professional Grade</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Hero Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-accent/20 to-primary-foreground/5 p-8 border border-primary-foreground/10">
                <div className="h-full w-full rounded-xl bg-gradient-to-br from-primary-foreground/10 to-transparent flex items-center justify-center">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center h-24 w-24 rounded-full bg-accent mb-4">
                      <Building2 className="h-12 w-12 text-accent-foreground" />
                    </div>
                    <h3 className="text-2xl font-display font-bold text-primary-foreground mb-2">
                      Sai Yash Enterprises
                    </h3>
                    <p className="text-primary-foreground/70">Building Excellence</p>
                  </div>
                </div>
              </div>
              
              {/* Floating Cards */}
              <div className="absolute -left-4 top-1/4 bg-background rounded-lg p-4 shadow-xl">
                <p className="text-2xl font-bold text-accent">10+</p>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
              <div className="absolute -right-4 bottom-1/4 bg-background rounded-lg p-4 shadow-xl">
                <p className="text-2xl font-bold text-accent">500+</p>
                <p className="text-sm text-muted-foreground">Projects Completed</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
