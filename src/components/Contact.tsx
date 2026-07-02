"use client";

import { MessageCircle, Mail, Clock, ArrowRight, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 bg-[#050505] overflow-hidden">
      {/* Decorative background gradients */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-neon-purple/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs uppercase tracking-widest font-bold text-neon-blue">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
            Ready to <span className="text-gradient-purple-blue">Boost</span> Your Brand?
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-sm sm:text-base font-light">
            Contact us today on WhatsApp or via Email. Our agents are ready to help customize packages and get your order started!
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          {/* WhatsApp Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card group p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between hover:border-neon-blue/30"
          >
            {/* Yellow Glow Back */}
            <div className="absolute inset-0 bg-radial-gradient(circle at center, rgba(255, 204, 0, 0.1) 0%, transparent 60%) opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none blur-[40px]" />
            
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-neon-blue/10 border border-neon-blue/20 flex items-center justify-center text-neon-blue group-hover:scale-105 transition-transform duration-300">
                  <MessageCircle size={24} className="fill-neon-blue/10" />
                </div>
                <span className="text-xs uppercase font-extrabold text-neon-blue tracking-wider bg-neon-blue/10 px-3 py-1 rounded-full border border-neon-blue/20">
                  Fastest Response
                </span>
              </div>

              {/* Text */}
              <div className="space-y-2">
                <h3 className="text-2xl font-extrabold text-white">WhatsApp Chat</h3>
                <p className="text-sm text-white/60 font-light leading-relaxed">
                  Start an instant text discussion. Perfect for customizing bundle packages, querying prices, and sending order confirmation details.
                </p>
              </div>

              {/* Detail Info */}
              <div className="pt-2 flex items-center gap-3 text-sm text-white/80 font-semibold">
                <Clock size={16} className="text-neon-blue" />
                <span>Available: 24/7 Support</span>
              </div>

              <div className="text-xl font-bold text-white font-mono tracking-wide">
                +94 707 926 767
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-8">
              <a
                href="https://wa.me/94707926767?text=Hi%20Brand%20Pilot,%20I'm%20interested%20in%20boosting%20my%20social%20media%20channels."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl bg-neon-blue text-black hover:bg-white font-bold text-sm tracking-wide shadow-lg shadow-neon-blue/15 hover:shadow-neon-blue/25 transition-all duration-300 hover:scale-103 cursor-pointer"
              >
                Chat on WhatsApp
                <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>

          {/* Email Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card group p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between hover:border-neon-purple/30"
          >
            {/* Red Glow Back */}
            <div className="absolute inset-0 bg-radial-gradient(circle at center, rgba(239, 68, 68, 0.08) 0%, transparent 60%) opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none blur-[40px]" />
            
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-neon-purple/10 border border-neon-purple/20 flex items-center justify-center text-neon-purple group-hover:scale-105 transition-transform duration-300">
                  <Mail size={24} />
                </div>
                <span className="text-xs uppercase font-extrabold text-neon-purple tracking-wider bg-neon-purple/10 px-3 py-1 rounded-full border border-neon-purple/20">
                  Official Queries
                </span>
              </div>

              {/* Text */}
              <div className="space-y-2">
                <h3 className="text-2xl font-extrabold text-white">Email Agency</h3>
                <p className="text-sm text-white/60 font-light leading-relaxed">
                  Send business quotes, customized agency partnerships, and large bulk order proposals. We reply to all inquiries within 2 hours.
                </p>
              </div>

              {/* Detail Info */}
              <div className="pt-2 flex items-center gap-3 text-sm text-white/80 font-semibold">
                <ShieldCheck size={16} className="text-neon-purple" />
                <span>Verified Official Inbox</span>
              </div>

              <div className="text-sm sm:text-base font-bold text-white font-mono break-all tracking-wide">
                brandpilotnewagency@gmail.com
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-8">
              <a
                href="mailto:brandpilotnewagency@gmail.com?subject=Inquiry%20about%20Social%20Media%20Growth%20Services"
                className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl bg-neon-purple text-white hover:bg-white hover:text-black font-bold text-sm tracking-wide shadow-lg hover:shadow-neon-purple/20 transition-all duration-300 hover:scale-103 cursor-pointer"
              >
                Send Email
                <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
