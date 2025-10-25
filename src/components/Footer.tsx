'use client';

import Link from 'next/link';
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
} from 'lucide-react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faTiktok,
  faWhatsapp,
  faXTwitter,
} from '@fortawesome/free-brands-svg-icons';
import { useServices } from '@/services/getservices';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { services } = useServices();

  const service_titles = services.map(service => ({
    title: service.title,
    id: service.id,
  }));

  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="container-custom py-16 px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-5">
          {/* Company Info */}
          <div>
            <div className="mb-6">
              <img src="/assets/images/logo-white.png" alt="Contivibe Logo" className="w-1/2" />
            </div>
            <p className="text-background/80 mb-6 leading-relaxed">
              We exist to transform moments into brand impact. We capture, create, and amplify stories with creativity, authenticity, and excellence, delivering world-class media solutions that inspire audiences, elevate brands, and empower communities.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { href: 'https://www.linkedin.com/company/contivibemedia/', icon: <Linkedin /> },
                { href: 'https://www.youtube.com/@Contivibemedia1', icon: <Youtube /> },
                { href: 'https://www.tiktok.com/@contivibemedia?_t=8r8h6ic819p&_r=1', icon: <FontAwesomeIcon icon={faTiktok} /> },
                { href: 'https://x.com/contivibemedia', icon: <FontAwesomeIcon icon={faXTwitter} /> },
                { href: 'https://www.instagram.com/contivibemedia/', icon: <Instagram /> },
                { href: 'https://www.facebook.com/contivibemedia', icon: <Facebook /> },
                { href: 'https://wa.me/256783694161', icon: <FontAwesomeIcon icon={faWhatsapp} /> },
              ].map(({ href, icon }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-primary flex items-center justify-center hover:bg-background/10 transition-colors duration-300 group"
                >
                  <div className="text-background group-hover:text-primary-foreground transition-colors duration-300">
                    {icon}
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-primary">Our Services</h4>
            <ul className="space-y-2 text-sm">
              {service_titles.map(service => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.id}`}
                    className="flex items-center text-background/80 hover:text-primary transition-colors duration-300 group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-primary mr-0 group-hover:mr-3 transition-all duration-300"></span>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-primary">Get In Touch</h4>
            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Email</p>
                  <a
                    href="mailto:sales@contivibemedia.com"
                    className="text-background/80 hover:text-primary transition-colors duration-300"
                  >
                    sales@contivibemedia.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Phone</p>
                  <div className="text-background/80 space-y-1">
                    <p>(+256) 393 252224</p>
                    <p>(+256) 783 694161</p>
                    <p>(+256) 751 238600</p>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Location</p>
                  <p className="text-background/80">
                    Msm Chambers - Plot 53, Kira Road - Kamwokya
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/20">
        <div className="container-custom py-6 px-5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/60">
            <div>© {currentYear} Contivibe Media. All rights reserved.</div>
            <div>
              Designed & Developed by{' '}
              <Link href="https://prosper-tech-com.vercel.app/" target='_blank' className="text-primary font-medium">ProsperSites</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
