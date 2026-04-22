import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, Users, Car, ChevronRight, CheckCircle2 } from 'lucide-react';
import React, { useState } from 'react';

const SERVICE_TYPES = [
  'Airport Transfer',
  'Corporate Shuttle',
  'Event Transport',
  'City Tour',
  'Group Charter',
  'Hourly Hire',
  'Other'
];

export default function Booking() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    pickup: '',
    dropoff: '',
    serviceType: 'Airport Transfer',
    passengers: '1-4',
    date: '',
    time: '',
    name: '',
    phone: '',
    email: '',
  });

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(step + 1);
  };

  const isFormValid = () => {
    return formData.pickup && formData.dropoff && formData.date && formData.time && formData.name && formData.phone;
  };

  return (
    <div className="pt-32 pb-24 min-h-screen flex items-center">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Side: Info */}
          <div className="lg:col-span-5 space-y-12">
            <div>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-5xl font-bold tracking-tight mb-6"
              >
                Book Your <span className="text-accent underline decoration-white/20 underline-offset-8">Shuttle</span>
              </motion.h1>
              <p className="text-xl text-secondary font-light leading-relaxed">
                Complete the form to receive an instant fixed-price quote. Our bookings team is available 24/7.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { icon: <MapPin size={20} />, text: 'Precise door-to-door service' },
                { icon: <CheckCircle2 size={20} />, text: 'No hidden fees or surge pricing' },
                { icon: <Car size={20} />, text: 'Professional, vetted drivers' },
                { icon: <Clock size={20} />, text: 'Instant confirmation via WhatsApp' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 text-dark/80">
                  <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center text-gold">
                    {item.icon}
                  </div>
                  <span className="font-semibold text-sm tracking-wide">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="p-8 bg-white rounded-3xl border border-border shadow-sm italic">
              <p className="text-secondary text-sm">
                * For airport arrivals, please include your flight number in the pickup location field so we can track your arrival.
              </p>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="lg:col-span-7 card-sleek overflow-hidden">
            {/* Progress Bar */}
            <div className="h-1.5 bg-slate-100 w-full flex">
              <div 
                className="h-full bg-gold transition-all duration-500 ease-in-out shadow-[0_0_10px_rgba(234,179,8,0.5)]" 
                style={{ width: `${(step / 3) * 100}%` }} 
              />
            </div>

            <div className="p-8 md:p-12">
              {step === 4 ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="w-20 h-20 bg-gold rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl">
                    <CheckCircle2 className="text-dark" size={40} />
                  </div>
                  <h2 className="text-2xl font-extrabold mb-4 text-dark">Request Submitted</h2>
                  <p className="text-muted mb-10 text-lg">Thank you, {formData.name}. Our dispatch team will contact you shortly with your custom quote via WhatsApp and Email.</p>
                  <button 
                    onClick={() => { setStep(1); setFormData({ ...formData, pickup: '', dropoff: '' }); }}
                    className="btn-sleek btn-sleek-primary px-10"
                  >
                    New Booking
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleNext}>
                  <div className="flex justify-between items-center mb-10">
                    <h2 className="text-xl font-bold text-dark border-b-2 border-gold pb-1">
                      {step === 1 && 'Trip Details'}
                      {step === 2 && 'Personal Info'}
                      {step === 3 && 'Confirm Details'}
                    </h2>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted">Step {step} of 3</span>
                  </div>

                  <div className="space-y-6">
                    {step === 1 && (
                      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="label-sleek">Pickup Location</label>
                            <div className="relative">
                              <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                              <input 
                                required
                                value={formData.pickup}
                                onChange={(e) => setFormData({ ...formData, pickup: e.target.value })}
                                type="text" 
                                placeholder="Address or Airport"
                                className="input-sleek !pl-12"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="label-sleek">Drop-off Location</label>
                            <div className="relative">
                              <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                              <input 
                                required
                                value={formData.dropoff}
                                onChange={(e) => setFormData({ ...formData, dropoff: e.target.value })}
                                type="text" 
                                placeholder="Hotel, Office, House"
                                className="input-sleek !pl-12"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="label-sleek">Service Type</label>
                            <select 
                              value={formData.serviceType}
                              onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                              className="input-sleek cursor-pointer"
                            >
                              {SERVICE_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
                            </select>
                          </div>
                          <div>
                            <label className="label-sleek">Passengers</label>
                            <select 
                              value={formData.passengers}
                              onChange={(e) => setFormData({ ...formData, passengers: e.target.value })}
                              className="input-sleek cursor-pointer"
                            >
                              {['1-4 (Sedan)', '5-7 (SUV)'].map(p => <option key={p} value={p}>{p}</option>)}
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="label-sleek">Date</label>
                            <div className="relative">
                              <Calendar size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                              <input 
                                required
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                type="date" 
                                className="input-sleek !pl-12 cursor-pointer"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="label-sleek">Time</label>
                            <div className="relative">
                              <Clock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                              <input 
                                required
                                value={formData.time}
                                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                type="time" 
                                className="input-sleek !pl-12 cursor-pointer"
                              />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                        <div>
                          <label className="label-sleek">Full Name</label>
                          <input 
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            type="text" 
                            placeholder="Your Name"
                            className="input-sleek"
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="label-sleek">Phone Number</label>
                            <input 
                              required
                              value={formData.phone}
                              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                              type="tel" 
                              placeholder="+27"
                              className="input-sleek"
                            />
                          </div>
                          <div>
                            <label className="label-sleek">Email Address</label>
                            <input 
                              required
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              type="email" 
                              placeholder="name@example.com"
                              className="input-sleek"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                        <div className="bg-slate-50 rounded-xl p-6 border border-border space-y-4">
                          <div className="flex justify-between border-b border-border pb-2 text-xs">
                            <span className="text-muted font-bold uppercase tracking-widest">Pickup</span>
                            <span className="font-bold text-dark text-right">{formData.pickup}</span>
                          </div>
                          <div className="flex justify-between border-b border-border pb-2 text-xs">
                            <span className="text-muted font-bold uppercase tracking-widest">Drop-off</span>
                            <span className="font-bold text-dark text-right">{formData.dropoff}</span>
                          </div>
                          <div className="flex justify-between border-b border-border pb-2 text-xs">
                            <span className="text-muted font-bold uppercase tracking-widest">Date & Time</span>
                            <span className="font-bold text-dark">{formData.date} at {formData.time}</span>
                          </div>
                          <div className="flex justify-between border-b border-border pb-2 text-xs">
                            <span className="text-muted font-bold uppercase tracking-widest">Service</span>
                            <span className="font-bold text-dark">{formData.serviceType} ({formData.passengers})</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-muted font-bold uppercase tracking-widest">Contact</span>
                            <span className="font-bold text-dark">{formData.name} ({formData.phone})</span>
                          </div>
                        </div>
                        <p className="text-[10px] text-muted italic px-2">
                          * By clicking submit, you agree to being contacted with a quote for this transport request.
                        </p>
                      </motion.div>
                    )}

                    <div className="flex gap-4 pt-6">
                      {step > 1 && (
                        <button 
                          type="button"
                          onClick={() => setStep(step - 1)}
                          className="flex-1 py-4 border border-border rounded-md font-bold text-sm hover:bg-slate-50 transition-all text-dark"
                        >
                          Back
                        </button>
                      )}
                      <button 
                        type={step === 3 ? "button" : "submit"}
                        onClick={step === 3 ? () => window.location.href = "https://wa.me/27724260375" : undefined}
                        disabled={step === 3 && !isFormValid()}
                        className="flex-[2] btn-sleek btn-sleek-primary"
                      >
                        {step === 3 ? 'Get WhatsApp Quote' : 'Continue'}
                        <ChevronRight size={18} className="ml-2" />
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
