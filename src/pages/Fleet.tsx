import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Users, Wind, Bluetooth, BatteryCharging, Zap, MapPin } from 'lucide-react';

const FLEET = [
  {
    name: 'Suzuki Ciaz Sedan',
    passengers: '1–4',
    img: 'https://i.ibb.co/6RrDVYHf/vehicle-ciaz-dt1-OU0ww.jpg',
    features: [
      { icon: <Wind size={16} />, label: 'Aircon' },
      { icon: <Bluetooth size={16} />, label: 'Bluetooth' },
      { icon: <Zap size={16} />, label: 'Fuel Efficient' },
      { icon: <MapPin size={16} />, label: 'Spacious Boot' },
    ],
    desc: 'Perfect for airport runs and quiet city commutes for individuals or couples.'
  },
  {
    name: 'Honda Amaze Sedan',
    passengers: '1–4',
    img: 'https://i.ibb.co/x874vnw5/vehicle-amaze-Azklrfi-K.jpg',
    features: [
      { icon: <Wind size={16} />, label: 'Aircon' },
      { icon: <BatteryCharging size={16} />, label: 'USB Charging' },
      { icon: <MapPin size={16} />, label: 'Safety Features' },
      { icon: <Zap size={16} />, label: 'Compact' },
    ],
    desc: 'Compact yet spacious, ideal for efficient travel through Cape Town streets.'
  },
  {
    name: 'Honda BR-V 7-Seater',
    passengers: '1–7',
    img: 'https://i.ibb.co/p6DD5fGT/vehicle-brv-B5-Ajg-F-a.jpg',
    features: [
      { icon: <Users size={16} />, label: '7 Seats' },
      { icon: <Wind size={16} />, label: 'Rear Aircon' },
      { icon: <MapPin size={16} />, label: 'Luggage Space' },
      { icon: <Zap size={16} />, label: 'GPS Tracking' },
    ],
    desc: 'The best option for families, small groups, or extra luggage requirements.'
  }
];

export default function Fleet() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-8"
          >
            Our <span className="text-accent underline decoration-white/20 underline-offset-8">Fleet</span>
          </motion.h1>
          <p className="text-xl text-secondary font-light leading-relaxed">
            Travel in comfort and style. Our vehicles are meticulously maintained and equipped with modern amenities to ensure a pleasant journey.
          </p>
        </div>

        <div className="space-y-24">
          {FLEET.map((vehicle, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-24 items-center`}
            >
              <div className="w-full lg:w-1/2 relative group">
                <div className="aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl relative z-10 border border-border">
                  <img 
                    src={vehicle.img} 
                    alt={vehicle.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className={`absolute -bottom-6 ${idx % 2 === 0 ? '-right-6' : '-left-6'} w-64 h-64 bg-gold/5 rounded-full blur-3xl -z-0`} />
              </div>

              <div className="w-full lg:w-1/2 space-y-8">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-gold/10 text-gold px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-gold/20 flex items-center gap-2">
                       <Users size={12} /> {vehicle.passengers} Passengers
                    </span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">{vehicle.name}</h2>
                  <p className="text-muted text-lg leading-relaxed font-light">
                    {vehicle.desc}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {vehicle.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 bg-white rounded-xl border border-border group hover:border-gold/30 transition-all shadow-sm">
                      <div className="text-gold group-hover:scale-110 transition-transform">
                        {feature.icon}
                      </div>
                      <span className="text-sm font-medium">{feature.label}</span>
                    </div>
                  ))}
                </div>

                <a 
                  href="https://wa.me/27724260375" 
                  className="btn-sleek btn-sleek-primary px-10"
                >
                  Book on WhatsApp
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Fleet Maintenance Note */}
        <div className="mt-32 p-12 bg-gold/5 border border-gold/20 rounded-[3rem] text-center max-w-4xl mx-auto shadow-sm">
          <Shield size={48} className="mx-auto text-gold mb-6" />
          <h3 className="text-3xl font-extrabold mb-4 text-dark tracking-tight">Meticulously Maintained</h3>
          <p className="text-muted leading-relaxed font-light italic text-lg">
            "We take safety seriously. All vehicles in our fleet undergo weekly safety inspections and monthly mechanical services. Our drivers are trained in defensive driving and passenger safety protocols."
          </p>
        </div>
      </div>
    </div>
  );
}

function Shield({ size, className }: { size: number, className: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}
