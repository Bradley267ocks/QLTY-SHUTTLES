import { motion } from 'motion/react';
import { Target, Eye, Heart, ShieldCheck } from 'lucide-react';

const VALUES = [
  { icon: <ShieldCheck size={32} />, title: 'Safety', desc: 'Our top priority in every journey we undertake.' },
  { icon: <Heart size={32} />, title: 'Customer Focus', desc: 'Putting your needs first with personalized service.' },
  { icon: <Target size={32} />, title: 'Integrity', desc: 'Transparent pricing and honest communication.' },
  { icon: <Eye size={32} />, title: 'Improvement', desc: 'Constantly evolving to serve you better.' },
];

export default function About() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        {/* Title Header */}
        <div className="max-w-4xl mx-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-8"
          >
            About <span className="text-accent underline decoration-white/20 underline-offset-8">QLTY Shuttles</span>
          </motion.h1>
          <p className="text-xl text-muted font-light leading-relaxed">
            Connecting people to their destinations with comfort and reliability for over a decade. We are more than just a transport service; we are your local travel partner in Cape Town.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl relative z-10 border border-border">
              <img 
                src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1000" 
                alt="Our story" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-gold/5 rounded-full blur-3xl -z-0" />
            <div className="absolute top-10 -left-10 w-24 h-24 bg-gold rounded-full flex flex-col items-center justify-center text-dark font-black text-2xl z-20 shadow-2xl border-4 border-white rotate-[-12deg]">
              <span className="leading-none">10yr</span>
              <span className="text-[10px] uppercase tracking-tighter">Experience</span>
            </div>
          </motion.div>
          <div className="space-y-6">
            <h2 className="text-sm font-bold uppercase tracking-widest text-gold">Our Story</h2>
            <h3 className="text-4xl font-extrabold tracking-tight">Making every mile memorable</h3>
            <p className="text-muted leading-relaxed">
              Founded with a simple mission — to make ground transportation seamless, affordable, and enjoyable. What started as a small fleet has grown into a trusted service connecting hundreds of locals and tourists daily.
            </p>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-12 rounded-3xl border border-border shadow-sm"
          >
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Target className="text-gold" /> Our Mission
            </h3>
            <p className="text-muted text-lg leading-relaxed">
              To provide safe, reliable, and affordable transportation, ensuring that every passenger reaches their destination with peace of mind and comfort.
            </p>
          </motion.div>
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-12 rounded-3xl border border-border shadow-sm"
          >
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Eye className="text-gold" /> Our Vision
            </h3>
            <p className="text-muted text-lg leading-relaxed">
              To be the most trusted shuttle service in South Africa, known for our unwavering punctuality, exceptional care, and modern fleet.
            </p>
          </motion.div>
        </div>

        {/* Values */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold mb-4 tracking-tight">Our Values</h2>
          <div className="w-12 h-1 bg-gold mx-auto mb-16" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {VALUES.map((val, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="w-20 h-20 bg-white shadow-md border border-border rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-dark group-hover:text-gold transition-all duration-300">
                  {val.icon}
                </div>
                <h4 className="text-xl font-bold mb-3">{val.title}</h4>
                <p className="text-muted text-sm">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
