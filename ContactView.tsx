import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MapPin, Linkedin, Send, CheckCircle, ShieldCheck, Phone, Clock } from 'lucide-react';

export default function ContactView() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    organization: '',
    message: '',
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Full name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please provide a valid email format';
    }
    if (!formData.message.trim()) errors.message = 'Please provide a message';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        subject: 'General Inquiry',
        organization: '',
        message: '',
      });
      
      // Auto dismiss success screen after some time
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <div className="space-y-16 py-8">
      {/* Header section */}
      <section className="text-center max-w-3xl mx-auto px-6">
        <span className="font-sans text-xs font-bold text-[#755b00] tracking-widest uppercase mb-3 block">
          Reach Out
        </span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#022448] mb-4">
          Let's Connect and Optimize Your Financial Strategy
        </h1>
        <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
          I am eager to engage with audit firms, SME businesses, and academic collaborators. Reach out below to explore potential internship or entry opportunities.
        </p>
      </section>

      {/* Main Grid: Form Left, Sidebar info & Map right */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Form Container: Left 7 Columns */}
        <div className="lg:col-span-7 bg-white border border-gray-100 rounded-2xl p-6 sm:p-10 shadow-sm relative">
          
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form 
                onSubmit={handleFormSubmit} 
                className="space-y-6"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                key="contact-form"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                      Full Name *
                    </label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full text-xs sm:text-sm p-3.5 border rounded-lg focus:ring-1 focus:ring-[#022448] focus:outline-none bg-gray-50 ${
                        formErrors.name ? 'border-red-400 focus:ring-red-400' : 'border-gray-200'
                      }`}
                      placeholder="e.g. John Doe"
                    />
                    {formErrors.name && (
                      <p className="text-[11px] text-red-500 font-semibold">{formErrors.name}</p>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                      Email Address *
                    </label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full text-xs sm:text-sm p-3.5 border rounded-lg focus:ring-1 focus:ring-[#022448] focus:outline-none bg-gray-50 ${
                        formErrors.email ? 'border-red-400 focus:ring-red-400' : 'border-gray-200'
                      }`}
                      placeholder="e.g. john@company.com"
                    />
                    {formErrors.email && (
                      <p className="text-[11px] text-red-500 font-semibold">{formErrors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Subject selector */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                      Subject
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full text-xs sm:text-sm p-3.5 border border-gray-200 bg-gray-50 rounded-lg focus:ring-1 focus:ring-[#022448] focus:outline-none"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Internship Opportunity">Internship Opportunity</option>
                      <option value="Audit Consulting">Audit / Internal Controls Advisory</option>
                      <option value="Tax Computation">Tax Advisory</option>
                      <option value="Academic Collaboration">Academic Collaboration</option>
                    </select>
                  </div>

                  {/* Organization field */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                      Organization
                    </label>
                    <input 
                      type="text" 
                      name="organization"
                      value={formData.organization}
                      onChange={handleInputChange}
                      className="w-full text-xs sm:text-sm p-3.5 border border-gray-200 bg-gray-50 rounded-lg focus:ring-1 focus:ring-[#022448] focus:outline-none"
                      placeholder="e.g. Acme Corp"
                    />
                  </div>
                </div>

                {/* Message field */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                    Message Details *
                  </label>
                  <textarea 
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`w-full text-xs sm:text-sm p-3.5 border rounded-lg focus:ring-1 focus:ring-[#022448] focus:outline-none bg-gray-50 ${
                      formErrors.message ? 'border-red-400 focus:ring-red-400' : 'border-gray-200'
                    }`}
                    placeholder="Describe your inquiry or vacancy parameters..."
                  />
                  {formErrors.message && (
                    <p className="text-[11px] text-red-500 font-semibold">{formErrors.message}</p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#022448] hover:bg-[#1e3a5f] text-white p-4 rounded-lg text-sm font-semibold transition-all hover:shadow-lg active:scale-98 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-80"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Dispatching Secure Query...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Secure Message
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div 
                className="py-12 text-center space-y-6"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                key="submission-success"
              >
                <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-xs">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-xl font-bold text-[#022448]">Message Dispatched!</h3>
                  <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
                    Thank you for your transmission. Your inquiry has been securely catalogued. Alissa will review the parameters and follow up shortly.
                  </p>
                </div>
                <div className="pt-4">
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="text-xs font-semibold text-[#022448] border-b-2 border-[#022448] pb-1 hover:text-[#755b00] hover:border-[#cea72c] transition-all cursor-pointer"
                  >
                    Send another query
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* Sidebar Contacts & Map details: Right 5 Columns */}
        <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
          
          <div className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
            <h3 className="font-display text-lg font-bold text-[#022448] border-l-4 border-[#cea72c] pl-4">
              Contact Channels
            </h3>
            
            <div className="space-y-5">
              
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-lg bg-gray-50 text-[#022448] flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Official Email</span>
                  <a href="mailto:alissa.nabila098@gmail.com" className="text-sm font-semibold text-[#022448] hover:underline">
                    alissa.nabila098@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-lg bg-gray-50 text-[#022448] flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Primary Location</span>
                  <p className="text-sm font-semibold text-[#022448]">Selangor, Malaysia</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-lg bg-gray-50 text-[#022448] flex items-center justify-center flex-shrink-0">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Professional Networking</span>
                  <a href="https://linkedin.com/in/alissa-nabila" target="_blank" rel="noreferrer" className="text-sm font-semibold text-[#022448] hover:underline">
                    linkedin.com/in/alissa-nabila
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Selangor Map Representation */}
          <div className="rounded-2xl border border-gray-100 overflow-hidden shadow-xs relative aspect-video w-full bg-gray-50 group">
            {/* Soft tint overlay */}
            <div className="absolute inset-0 bg-[#022448]/5 group-hover:bg-transparent transition-all duration-300" />
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJL3eDp9eVSHdPGuqxgOfgYK0UpOztq54uGicoNp4DVHaUW84lEzIJuBAGcVektKFih9U46FJ5ESBGhmvD_29aoi_q0nuTnhWOQdF7LffeGDGPgEG_lzacViDnz-inG89sul--Kh3lLT1mmnmHibO7wsk51if6vXet37yxpS12Vzshrm2ZGHFq-41Q6UVfvvSb-MqLB8CJ3HTFVd0dvVjYFZrkCBJhumam3-z7Pz-OxLLw1HDaTN5k9g" 
              alt="Minimalist Map Representation of Selangor Malaysia" 
              className="w-full h-full object-cover group-hover:scale-101 transition-transform duration-500"
            />
            {/* Interactive pin */}
            <div className="absolute top-[48%] left-[45%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
              <span className="w-3.5 h-3.5 rounded-full bg-red-600 border-2 border-white shadow-xs animate-ping absolute" />
              <span className="w-3.5 h-3.5 rounded-full bg-red-600 border-2 border-white shadow-xs" />
              <div className="mt-1 bg-white border border-gray-100 rounded px-2 py-0.5 text-[9px] font-bold text-[#022448] shadow-xs uppercase">
                Selangor
              </div>
            </div>
          </div>

        </div>

      </section>
    </div>
  );
}
