import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Calendar, FolderCheck, Route, Users } from "lucide-react";

const stats = [
  {
    icon: Calendar,
    value: 10,
    suffix: "+",
    label: "Years Experience",
    description: "Since 2013",
  },
  {
    icon: FolderCheck,
    value: 500,
    suffix: "+",
    label: "Projects Completed",
    description: "Successful Deliveries",
  },
  {
    icon: Route,
    value: 1650,
    suffix: "+ KM",
    label: "OFC Laid",
    description: "Telecom Infrastructure",
  },
  {
    icon: Users,
    value: 50,
    suffix: "+",
    label: "Happy Clients",
    description: "Trusted Partners",
  },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-bold text-accent">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export function StatsSection() {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="heading-secondary text-foreground mb-4">
            Our Track Record
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Numbers that speak for our commitment to excellence and quality in every project we undertake.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background rounded-xl p-6 text-center shadow-sm border card-hover"
            >
              <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-accent/10 mb-4">
                <stat.icon className="h-7 w-7 text-accent" />
              </div>
              <Counter value={stat.value} suffix={stat.suffix} />
              <p className="font-semibold text-foreground mt-2">{stat.label}</p>
              <p className="text-sm text-muted-foreground">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
