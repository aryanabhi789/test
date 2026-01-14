import { motion } from "framer-motion";

const clients = [
  { name: "Reliance Retail", shortName: "Reliance" },
  { name: "TATA Projects", shortName: "TATA" },
  { name: "Ashoka Buildcon Ltd.", shortName: "Ashoka" },
  { name: "Indus Towers Ltd.", shortName: "Indus" },
  { name: "Sterlite Technologies", shortName: "Sterlite" },
  { name: "RailTel Corporation", shortName: "RailTel" },
  { name: "Bharat Broadband", shortName: "BharatNet" },
  { name: "CITIL", shortName: "CITIL" },
  { name: "Tejas Networks", shortName: "Tejas" },
  { name: "TCIL", shortName: "TCIL" },
];

export function ClientsCarousel() {
  return (
    <section className="py-12 bg-primary overflow-hidden">
      <div className="container-custom mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Trusted By</span>
          <h2 className="text-2xl font-display font-bold text-primary-foreground mt-2">
            Our Valued Clients
          </h2>
        </motion.div>
      </div>

      {/* Scrolling Carousel */}
      <div className="relative">
        <div className="flex animate-scroll">
          {/* First set of logos */}
          {clients.map((client, index) => (
            <div
              key={`first-${index}`}
              className="flex-shrink-0 mx-8 flex items-center justify-center"
            >
              <div className="bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-lg px-8 py-4 min-w-[160px]">
                <p className="text-primary-foreground font-semibold text-center whitespace-nowrap">
                  {client.shortName}
                </p>
              </div>
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          {clients.map((client, index) => (
            <div
              key={`second-${index}`}
              className="flex-shrink-0 mx-8 flex items-center justify-center"
            >
              <div className="bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-lg px-8 py-4 min-w-[160px]">
                <p className="text-primary-foreground font-semibold text-center whitespace-nowrap">
                  {client.shortName}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Client List */}
      <div className="container-custom mt-8">
        <p className="text-center text-primary-foreground/60 text-sm">
          Partnering with leading corporations across telecom, infrastructure, and retail sectors
        </p>
      </div>
    </section>
  );
}
