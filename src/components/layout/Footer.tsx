import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

const services = [
  "Interior Designing",
  "Earthmoving Services",
  "Telecom Tower Work",
  "OFC Laying Work",
  "Road Development",
  "Electrical Work",
];

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-lg bg-accent flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-lg">SY</span>
              </div>
              <div>
                <h3 className="font-display font-bold text-lg">Sai Yash Enterprises</h3>
              </div>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              A progressive company with a vision to lead in building services, 
              providing quality infrastructure and construction solutions since 2013.
            </p>
            <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
              <Clock className="h-4 w-4 text-accent" />
              <span>Mon - Sat: 9:00 AM - 6:00 PM</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-primary-foreground/80 hover:text-accent transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Our Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-primary-foreground/80 text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/80 text-sm">
                  Nashik, Maharashtra, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-accent flex-shrink-0" />
                <div className="text-sm">
                  <a href="tel:9860766826" className="text-primary-foreground/80 hover:text-accent transition-colors block">
                    9860766826
                  </a>
                  <a href="tel:8999849094" className="text-primary-foreground/80 hover:text-accent transition-colors block">
                    8999849094
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-accent flex-shrink-0" />
                <a href="mailto:vgsamudre@rediffmail.com" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm break-all">
                  vgsamudre@rediffmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/60">
            <p>© {new Date().getFullYear()} Sai Yash Enterprises. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <span>GST: 27AJFPS3757G1ZU</span>
              <span>PAN: AJFPS3757G</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
