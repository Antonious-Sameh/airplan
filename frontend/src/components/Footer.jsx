import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-12">
          {/* Brand Info */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-white text-primary p-2 rounded-xl shadow-sm">
                <Plane className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold tracking-tight">SkyLine Airways</span>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed text-sm sm:text-base max-w-sm">
              Your trusted partner for seamless travel experiences across the globe. We connect you to what matters most.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <span className="font-semibold text-lg mb-6 block">Quick links</span>
            <div className="space-y-3 sm:space-y-4">
              <Link to="/" className="block text-primary-foreground/80 hover:text-white transition-colors text-sm sm:text-base">
                Home
              </Link>
              <Link to="/flights" className="block text-primary-foreground/80 hover:text-white transition-colors text-sm sm:text-base">
                Flights
              </Link>
              <Link to="/my-bookings" className="block text-primary-foreground/80 hover:text-white transition-colors text-sm sm:text-base">
                My bookings
              </Link>
            </div>
          </div>
          
          {/* Contact */}
          <div>
            <span className="font-semibold text-lg mb-6 block">Contact us</span>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 text-primary-foreground/80">
                <Phone className="w-5 h-5 shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base">+1 555-0199</span>
              </div>
              <div className="flex items-start space-x-3 text-primary-foreground/80">
                <Mail className="w-5 h-5 shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base">info@skyline.com</span>
              </div>
              <div className="flex items-start space-x-3 text-primary-foreground/80">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base">123 Aviation Blvd<br/>New York, NY 10001</span>
              </div>
            </div>
          </div>
          
          {/* Social */}
          <div>
            <span className="font-semibold text-lg mb-6 block">Follow us</span>
            <div className="flex flex-wrap gap-3">
              <a href="#" aria-label="Facebook" className="bg-white/10 hover:bg-white/20 p-2.5 rounded-xl transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" aria-label="Twitter" className="bg-white/10 hover:bg-white/20 p-2.5 rounded-xl transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" aria-label="Instagram" className="bg-white/10 hover:bg-white/20 p-2.5 rounded-xl transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" aria-label="LinkedIn" className="bg-white/10 hover:bg-white/20 p-2.5 rounded-xl transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} SkyLine Airways. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-sm">
            <a href="#" className="text-primary-foreground/60 hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-primary-foreground/60 hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-primary-foreground/60 hover:text-white transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;