import { motion } from 'motion/react';
import { Phone, Mail, Clock, MessageSquare, Send, MapPin } from 'lucide-react';
import React, { useState } from 'react';

export default function Contact() {
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    setTimeout(() => setFormState('sent'), 1500);
  };

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-8"
          >
            Get in <span className="text-accent underline decoration-white/20 underline-offset-8">Touch</span>
          </motion.h1>
          <p className="text-xl text-secondary font-light leading-relaxed">
            Have questions about our services or need a quick quote? Our team is available 24/7 to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Info */}
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 bg-white border border-border shadow-sm rounded-xl group hover:border-gold/30 transition-all">
                <Phone className="text-gold mb-4 group-hover:scale-110 transition-transform" size={28} />
                <h4 className="font-bold mb-2">Phone</h4>
                <a href="tel:+27724260375" className="text-muted hover:text-dark transition-colors text-sm break-all">
                  +27 72 426 0375
                </a>
              </div>
              <div className="p-8 bg-white border border-border shadow-sm rounded-xl group hover:border-gold/30 transition-all">
                <Mail className="text-gold mb-4 group-hover:scale-110 transition-transform" size={28} />
                <h4 className="font-bold mb-2">Email</h4>
                <a href="mailto:info@qltyshuttles.co.za" className="text-muted hover:text-dark transition-colors text-sm break-all">
                  info@qltyshuttles.co.za
                </a>
              </div>
              <div className="p-8 bg-white border border-border shadow-sm rounded-xl group hover:border-gold/30 transition-all">
                <Clock className="text-gold mb-4 group-hover:scale-110 transition-transform" size={28} />
                <h4 className="font-bold mb-2">Operating Hours</h4>
                <p className="text-muted text-sm">Open 24 Hours / 7 Days a Week</p>
              </div>
              <div className="p-8 bg-white border border-border shadow-sm rounded-xl group hover:border-gold/30 transition-all">
                <MapPin className="text-gold mb-4 group-hover:scale-110 transition-transform" size={28} />
                <h4 className="font-bold mb-2">Location</h4>
                <p className="text-muted text-sm">Cape Town, South Africa</p>
              </div>
            </div>

            <div className="p-10 bg-green-50/50 border border-green-200 rounded-[2rem] flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <h3 className="text-2xl font-bold mb-2 text-dark">Prefer WhatsApp?</h3>
                <p className="text-muted text-sm">Click below to chat with our booking agent instantly.</p>
              </div>
              <a href="https://wa.me/27724260375" className="btn-sleek bg-green-500 text-white px-8">
                <MessageSquare size={20} className="mr-2" /> WhatsApp
              </a>
            </div>

            {/* Map Placeholder */}
            <div className="aspect-video w-full bg-slate-100 rounded-[2rem] overflow-hidden border border-border relative">
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-10">
                <MapPin size={48} className="text-gold mb-4 opacity-50" />
                <h4 className="text-xl font-bold mb-2">Our Operating Area</h4>
                <p className="text-muted text-sm max-w-xs">We cover the entire Western Cape, specializing in Cape Town CBD, Airport, and surrounding suburbs.</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="card-sleek p-10 md:p-14 h-fit">
            <h3 className="text-2xl font-bold mb-8 text-dark border-b-2 border-gold inline-block pb-1">Send a Message</h3>
            
            {formState === 'sent' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20"
              >
                <div className="w-20 h-20 bg-gold rounded-full flex items-center justify-center mx-auto mb-6">
                  <Send className="text-dark" size={32} />
                </div>
                <h4 className="text-2xl font-bold mb-2">Message Sent!</h4>
                <p className="text-muted">We'll get back to you as soon as possible.</p>
                <button 
                  onClick={() => setFormState('idle')}
                  className="mt-8 text-gold font-bold underline underline-offset-8"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="label-sleek">Full Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Your Name"
                    className="input-sleek"
                  />
                </div>
                <div>
                  <label className="label-sleek">Email Address</label>
                  <input 
                    required
                    type="email" 
                    placeholder="name@example.com"
                    className="input-sleek"
                  />
                </div>
                <div>
                  <label className="label-sleek">Message</label>
                  <textarea 
                    required
                    rows={6}
                    placeholder="How can we help you?"
                    className="input-sleek resize-none"
                  />
                </div>
                <button 
                  disabled={formState === 'sending'}
                  type="submit" 
                  className="btn-sleek btn-sleek-primary w-full"
                >
                  {formState === 'sending' ? 'Sending...' : 'Send Message'}
                  <Send size={18} className="ml-2" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
