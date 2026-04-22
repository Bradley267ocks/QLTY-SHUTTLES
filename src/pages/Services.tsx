import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Plane, Building, Users, Map, Calendar, Clock, ArrowRight } from 'lucide-react';

const SERVICES = [
  {
    icon: <Plane size={32} />,
    title: 'Airport Transfers',
    desc: 'Stress-free pickups and drop-offs with comprehensive flight tracking. We wait for you even if your flight is delayed.',
    features: ['Flight Tracking', 'Meet & Greet', 'Luggage Assistance'],
    img: 'https://images.unsplash.com/photo-1436491865332-7a61a109c0f3?auto=format&fit=crop&q=80&w=800'
  },
  {
    icon: <Building size={32} />,
    title: 'Corporate Shuttles',
    desc: 'Reliable transport for employees and executive travel. Maintain productivity while we handle the traffic.',
    features: ['Wi-Fi Available', 'Professional Attire', 'Monthly Billing'],
    img: 'https://images.unsplash.com/photo-1494783367193-149034c05e8f?auto=format&fit=crop&q=80&w=800'
  },
  {
    icon: <Users size={32} />,
    title: 'Event Transport',
    desc: 'Perfect for weddings, conferences, and large group outings. Coordinate your guests with ease.',
    features: ['Large Group Handling', 'Custom Scheduling', 'Dedicated Coordinator'],
    img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800'
  },
  {
    icon: <Map size={32} />,
    title: 'City Tours',
    desc: 'Discover the beauty of Cape Town with our guided shuttle tours. Customizable itineraries focused on your interests.',
    features: ['Expert Local Knowledge', 'Sightseeing Stops', 'Flexible Timing'],
    img: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=800'
  },
  {
    icon: <Calendar size={32} />,
    title: 'Group Charters',
    desc: 'Flexible transport solutions for sports teams, social clubs, and school excursions.',
    features: ['Safe for Students', 'High Capacity', 'Long-distance Travel'],
    img: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&q=80&w=800'
  },
  {
    icon: <Clock size={32} />,
    title: 'Hourly Hire',
    desc: 'Book a professional driver and vehicle per hour for ultimate flexibility during your stay.',
    features: ['Minimum 2 Hours', 'On-call Availability', 'Unrestricted Stops'],
    img: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=800'
  }
];

export default function Services() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-8"
          >
            Our <span className="text-accent underline decoration-white/20 underline-offset-8">Premium</span> Services
          </motion.h1>
          <p className="text-xl text-secondary font-light leading-relaxed">
            From individual airport transfers to large-scale event logistics, we offer a diverse range of transport solutions tailored to you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white border border-border rounded-2xl p-10 group hover:shadow-xl transition-all flex flex-col items-start text-left"
            >
              <div className="w-16 h-16 bg-gold text-dark flex items-center justify-center rounded-2xl shadow-lg mb-8 group-hover:scale-110 transition-transform duration-500">
                {service.icon}
              </div>
              
              <div className="flex-grow flex flex-col w-full">
                <h3 className="text-2xl font-extrabold mb-4 text-dark">{service.title}</h3>
                <p className="text-muted text-sm leading-relaxed mb-8 flex-grow font-light">
                  {service.desc}
                </p>
                <div className="space-y-3 mb-10">
                  {service.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-3 text-xs font-bold text-dark/70 uppercase tracking-wide">
                      <div className="w-2 h-2 bg-gold rounded-full" />
                      {feat}
                    </div>
                  ))}
                </div>
                <a 
                  href="https://wa.me/27724260375" 
                  className="btn-sleek btn-sleek-primary w-full shadow-lg shadow-gold/10"
                >
                  Book on WhatsApp <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Custom Solution CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 bg-accent p-12 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden border border-white/10"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-extrabold mb-4 tracking-tight">Need a Custom Transport Solution?</h2>
              <p className="text-lg text-white/70 leading-relaxed font-light">
                Our team can handle complex logistics for large groups, film sets, and major conferences. Let's discuss your specific requirements.
              </p>
            </div>
            <Link to="/contact" className="btn-sleek btn-sleek-primary px-10 py-5">
              Contact Us Today
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
