"use client";

import Image from "next/image";
import { Heart, MessageSquare, Mail } from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon, TikTokIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="relative bg-[#040407] border-t border-white/5 pt-16 pb-8 overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-neon-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-white/5">
          
          {/* Logo & Description */}
          <div className="md:col-span-5 space-y-4">
            <a href="#home" className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-full overflow-hidden border border-white/20 bg-white">
                <Image
                  src="/logo/logo.jpg"
                  alt="Brand Pilot Logo"
                  fill
                  className="object-cover"
                  sizes="36px"
                />
              </div>
              <span className="font-black text-lg tracking-wider text-white">
                Brand<span className="text-neon-blue">Pilot</span>
              </span>
            </a>
            <p className="text-white/60 text-sm font-light leading-relaxed max-w-sm">
              Helping creators, influencers, and businesses boost social media credibility. We deliver premium likes, views, followers, and subscribers safely and fast.
            </p>
            
            {/* Social channels */}
            <div className="flex items-center gap-4 text-white/50 pt-2">
              <a href="https://wa.me/94707926767" target="_blank" rel="noopener noreferrer" className="hover:text-neon-blue transition-colors duration-200">
                <FacebookIcon size={16} />
              </a>
              <a href="https://wa.me/94707926767" target="_blank" rel="noopener noreferrer" className="hover:text-neon-blue transition-colors duration-200">
                <InstagramIcon size={16} />
              </a>
              <a href="https://wa.me/94707926767" target="_blank" rel="noopener noreferrer" className="hover:text-neon-blue transition-colors duration-200">
                <YoutubeIcon size={16} />
              </a>
              <a href="https://wa.me/94707926767" target="_blank" rel="noopener noreferrer" className="hover:text-neon-blue transition-colors duration-200">
                <TikTokIcon size={16} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Quick Navigation</h4>
            <ul className="space-y-2 text-sm text-white/60 font-light">
              <li><a href="#home" className="hover:text-neon-blue transition-colors duration-200">Home</a></li>
              <li><a href="#about" className="hover:text-neon-blue transition-colors duration-200">About Us</a></li>
              <li><a href="#services" className="hover:text-neon-blue transition-colors duration-200">Services</a></li>
              <li><a href="#packages" className="hover:text-neon-blue transition-colors duration-200">Packages</a></li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Contact Info</h4>
            <ul className="space-y-3 text-sm text-white/60 font-light">
              <li className="flex items-center gap-3">
                <MessageSquare size={16} className="text-neon-blue" />
                <a href="https://wa.me/94707926767" className="hover:text-white transition-colors duration-200 font-mono">0707926767</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-neon-blue" />
                <a href="mailto:brandpilotnewagency@gmail.com" className="hover:text-white transition-colors duration-200 font-mono font-light">brandpilotnewagency@gmail.com</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Copy Rights */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/40 gap-4">
          <p>
            &copy; 2026 Brand Pilot Agency. All Rights Reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Made with <Heart size={12} className="text-red-500 fill-red-500" /> for digital builders.
          </p>
        </div>
      </div>
    </footer>
  );
}
