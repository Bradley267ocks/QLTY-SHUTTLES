import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white py-16">
      <div className="container mx-auto px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-10">
          {/* Company Info */}
          <div className="footer-info">
            <h5 className="text-gold font-bold text-xs uppercase tracking-widest mb-4">QLTY Shuttles</h5>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              Premium shuttle services for every journey. Dedicated to connecting people to their destinations with comfort and reliability for over a decade.
            </p>
            <p className="text-[11px] text-white/40">
              Powered by <a href="https://www.vibrantws.co.za" className="hover:text-gold underline underline-offset-4">Vibrant Web Solutions</a>
            </p>
          </div>

          {/* Contact Info */}
          <div className="footer-info">
            <h5 className="text-gold font-bold text-xs uppercase tracking-widest mb-4">Contact Us</h5>
            <div className="space-y-3 text-sm text-white/70">
              <p className="flex items-center gap-3">
                <span className="text-gold">📞</span> +27 72 426 0375
              </p>
              <p className="flex items-center gap-3">
                <span className="text-gold">📧</span> info@qltyshuttles.co.za
              </p>
              <p className="flex items-center gap-3">
                <span className="text-gold">📍</span> Open 24/7
              </p>
            </div>
          </div>

          {/* Our Fleet */}
          <div className="footer-info">
            <h5 className="text-gold font-bold text-xs uppercase tracking-widest mb-4">Our Fleet</h5>
            <div className="flex flex-wrap gap-2 mt-1">
              <div className="text-[10px] bg-white/10 px-3 py-2 rounded">
                Suzuki Ciaz<br/>Sedan
              </div>
              <div className="text-[10px] bg-white/10 px-3 py-2 rounded">
                Honda Amaze<br/>Sedan
              </div>
              <div className="text-[10px] bg-white/10 px-3 py-2 rounded">
                Honda BR-V<br/>7-Seater
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center md:text-left">
          <p className="text-white/30 text-[10px] uppercase tracking-widest">
            © {currentYear} QLTY Shuttles. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
