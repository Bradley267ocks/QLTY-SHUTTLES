import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Shield, Clock, MapPin, CheckCircle2, Star, ArrowRight, MessageSquare } from 'lucide-react';

const IMAGES = {
  hero: 'https://i.ibb.co/6RrDVYHf/vehicle-ciaz-dt1-OU0ww.jpg',
  airport: 'https://images.unsplash.com/photo-1436491865332-7a61a109c0f3?auto=format&fit=crop&q=80&w=1000',
  corporate: 'https://images.unsplash.com/photo-1494783367193-149034c05e8f?auto=format&fit=crop&q=80&w=1000',
  tours: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=1000',
};

const FEATURES = [
  { icon: <Clock size={24} />, title: 'Always On Time', desc: 'Precision tracking and punctual drivers.' },
  { icon: <Shield size={24} />, title: '24/7 Availability', desc: 'Ready whenever you need us, day or night.' },
  { icon: <MapPin size={24} />, title: 'Door-to-Door', desc: 'Seamless pickups and drop-offs at your doorstep.' },
  { icon: <CheckCircle2 size={24} />, title: 'Safe & Reliable', desc: 'Vetted drivers and well-maintained fleet.' },
  { icon: <Star size={24} />, title: 'Group Friendly', desc: 'Small groups to large event transportation.' },
];

const SERVICES_PREVIEW = [
  { title: 'Airport Transfers', img: IMAGES.airport, price: 'From R250' },
  { title: 'Corporate Shuttles', img: IMAGES.corporate, price: 'From R150' },
  { title: 'City Tours', img: IMAGES.tours, price: 'From R300/hour' },
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center pt-20 bg-dark overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={IMAGES.hero} 
            alt="Hero background" 
            className="w-full h-full object-cover opacity-40 animate-pulse-slow"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-dark/40" />
        </div>

        <div className="container mx-auto px-10 relative z-10 flex flex-col lg:flex-row items-center gap-16 py-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <div className="inline-block px-4 py-1.5 bg-gold/20 border border-gold/30 rounded-full text-gold text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-sm">
              Available 24/7 in Cape Town
            </div>
            <h1 
              className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1] text-white"
              style={{ textShadow: '2px 4px 12px rgba(0,0,0,0.8)' }}
            >
              Shuttle Services <br/>
              <span className="text-gold">You Can Trust.</span>
            </h1>
            <p 
              className="text-xl text-white mb-10 font-medium leading-relaxed max-w-lg"
              style={{ textShadow: '1px 2px 8px rgba(0,0,0,0.8)' }}
            >
              Reliable airport transfers, corporate travel, and private shuttle services. Safe, comfortable, and always on time.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/fleet" className="btn-sleek btn-sleek-primary px-8">
                View Our Fleet
              </Link>
              <Link to="/about" className="btn-sleek border border-white/20 text-white hover:bg-white/10 px-8">
                About Us
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="w-full lg:w-[450px]"
          >
            <div className="bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden border border-border">
              <div className="bg-gold px-8 py-6">
                <h3 className="text-xl font-extrabold text-dark tracking-tight">Quick Quote</h3>
                <p className="text-dark/60 text-xs font-bold uppercase tracking-wider">Calculate your fare instantly</p>
              </div>
              <div className="p-8 space-y-5">
                <div className="space-y-4">
                  <div>
                    <label className="label-sleek">Pickup Location</label>
                    <div className="relative">
                      <MapPin size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                      <input type="text" placeholder="e.g. Cape Town Airport" className="input-sleek !pl-11" />
                    </div>
                  </div>
                  <div>
                    <label className="label-sleek">Drop-off Location</label>
                    <div className="relative">
                      <MapPin size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                      <input type="text" placeholder="e.g. Waterfront Hotel" className="input-sleek !pl-11" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label-sleek">Passengers</label>
                      <select className="input-sleek cursor-pointer">
                        <option>1-4 People</option>
                        <option>5-7 People</option>
                      </select>
                    </div>
                    <div>
                      <label className="label-sleek">Service</label>
                      <select className="input-sleek cursor-pointer">
                        <option>Airport</option>
                        <option>City Trip</option>
                        <option>Full Day</option>
                      </select>
                    </div>
                  </div>
                </div>
                <a href="https://wa.me/27724260375" className="btn-sleek btn-sleek-primary w-full shadow-lg shadow-gold/20 py-4 uppercase tracking-widest text-xs">
                   <MessageSquare size={14} className="mr-2" /> Get WhatsApp Quote
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us / Features */}
      <section className="py-16 bg-white border-b border-border">
        <div className="container mx-auto px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {FEATURES.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start gap-4"
              >
                <div className="w-12 h-12 bg-yellow-50 rounded-lg flex items-center justify-center text-gold flex-shrink-0">
                  {feature.icon}
                </div>
                <div>
                  <h4 className="text-sm font-bold mb-1">{feature.title}</h4>
                  <p className="text-muted text-xs leading-relaxed font-medium">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-light">
        <div className="container mx-auto px-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="text-3xl font-extrabold mb-4 uppercase tracking-tight">Our Services</h2>
              <div className="w-12 h-1 bg-gold mb-4" />
              <p className="text-muted font-light max-w-xl">
                We provide a wide range of professional transportation solutions tailored to your specific needs.
              </p>
            </div>
            <Link to="/services" className="text-dark font-bold text-sm flex items-center gap-2 group transition-colors hover:text-gold uppercase tracking-widest">
              View All Services <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Airport Transfers', icon: <MapPin className="text-gold" size={32} />, price: 'From R250' },
              { title: 'Corporate Shuttles', icon: <Clock className="text-gold" size={32} />, price: 'From R150' },
              { title: 'City Tours', icon: <Star className="text-gold" size={32} />, price: 'From R300/hour' },
            ].map((service, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="card-sleek p-8 group border-none shadow-lg flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  {service.icon}
                </div>
                <div className="bg-slate-100 px-3 py-1 rounded shadow-sm text-[10px] font-bold uppercase tracking-widest text-dark mb-4">
                  {service.price}
                </div>
                <h3 className="text-xl font-extrabold mb-6 text-dark tracking-tight">{service.title}</h3>
                <a href="https://wa.me/27724260375" className="text-xs font-bold text-gold uppercase tracking-widest border-b border-gold/30 pb-0.5 hover:border-gold transition-all">
                  Book on WhatsApp
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Final Section */}
      <section className="py-20 bg-dark text-white text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gold/5 pointer-events-none" />
        <div className="container mx-auto px-10 relative z-10">
          <h2 className="text-4xl font-extrabold mb-6 tracking-tight">Ready to Ride?</h2>
          <p className="text-white/60 mb-10 font-light text-lg max-w-2xl mx-auto">
            Get your quote in 30 seconds and experience the most reliable shuttle service in Cape Town.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="https://wa.me/27724260375" className="btn-sleek btn-sleek-primary px-10 py-4">
              Get WhatsApp Quote
            </a>
            <a href="https://wa.me/27724260375" className="btn-sleek bg-green-500 text-white px-10 py-4 hover:bg-green-600">
              <MessageSquare size={18} className="mr-2" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
