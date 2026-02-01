
import React from 'react';
import ContactForm from './ContactForm';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-24 px-[5%] bg-gradient-to-t from-fahm-dark-header to-fahm-bg">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold font-poppins text-white mb-4">
          Contact <span className="text-fahm-primary">Us</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Reach out to our team for strategic inquiries and sovereign health intelligence solutions.
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-stretch">
        {/* Contact Details Card */}
        <div className="flex flex-col">
            <div className="h-full bg-fahm-dark-card p-8 rounded-2xl border border-white/5 shadow-card-glow hover:border-fahm-primary/20 transition-all duration-300">
              <h3 className="text-2xl font-bold text-white mb-8 font-poppins border-b border-white/5 pb-4">Get in Touch</h3>
              
              <div className="space-y-8">
                {/* Email */}
                <div className="flex items-start gap-5 group">
                    <div className="w-12 h-12 rounded-full bg-fahm-primary/10 flex items-center justify-center text-fahm-primary shrink-0 group-hover:bg-fahm-primary group-hover:text-fahm-bg transition-colors duration-300">
                        <Mail className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                        <p className="text-xs text-fahm-secondary font-bold uppercase tracking-wider mb-1">Email</p>
                        <a href="mailto:info@FAHMbiotech.com" className="text-white hover:text-fahm-primary transition-colors text-lg break-all font-medium">
                            info@FAHMbiotech.com
                        </a>
                    </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-5 group">
                    <div className="w-12 h-12 rounded-full bg-fahm-primary/10 flex items-center justify-center text-fahm-primary shrink-0 group-hover:bg-fahm-primary group-hover:text-fahm-bg transition-colors duration-300">
                        <Phone className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                        <p className="text-xs text-fahm-secondary font-bold uppercase tracking-wider mb-1">Phone</p>
                        <a href="tel:+966557101103" className="text-white hover:text-fahm-primary transition-colors text-lg font-medium">
                            +966 55 710 1103
                        </a>
                    </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-5 group">
                    <div className="w-12 h-12 rounded-full bg-fahm-primary/10 flex items-center justify-center text-fahm-primary shrink-0 group-hover:bg-fahm-primary group-hover:text-fahm-bg transition-colors duration-300">
                        <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                        <p className="text-xs text-fahm-secondary font-bold uppercase tracking-wider mb-1">Chat</p>
                        <a href="https://wa.me/966557101103" target="_blank" rel="noopener noreferrer" className="text-white hover:text-fahm-primary transition-colors text-lg font-medium">
                            WhatsApp
                        </a>
                    </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-5 group">
                    <div className="w-12 h-12 rounded-full bg-fahm-primary/10 flex items-center justify-center text-fahm-primary shrink-0 group-hover:bg-fahm-primary group-hover:text-fahm-bg transition-colors duration-300">
                        <MapPin className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                        <p className="text-xs text-fahm-secondary font-bold uppercase tracking-wider mb-1">Location</p>
                        <span className="text-white text-lg font-medium">
                            Riyadh, Saudi Arabia
                        </span>
                    </div>
                </div>
              </div>
            </div>
        </div>

        {/* Form Container */}
        <div className="bg-fahm-dark-card p-8 rounded-2xl border border-white/5 shadow-card-glow hover:border-fahm-primary/20 transition-all duration-300">
             <h3 className="text-2xl font-bold text-white mb-6 font-poppins border-b border-white/5 pb-4">Send a Message</h3>
             <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
