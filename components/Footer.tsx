import React from 'react';
import { Facebook, Twitter, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-blue-dark text-slate-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1: Brand */}
          <div className="md:col-span-1">
            <a href="#" className="flex items-center space-x-3 mb-4">
              <svg width="40" height="40" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="26" cy="26" r="26" fill="white"/>
                <path d="M19.5 37L26 15L32.5 37" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="22" y1="29" x2="30" y2="29" stroke="#CA8A04" strokeWidth="2.5" strokeLinecap="round"/>
              </svg>
              <div>
                <span className="font-bold text-lg text-white block leading-tight">Ahmad Travel</span>
                <span className="text-xs text-slate-400 block leading-tight">Attock</span>
              </div>
            </a>
            <p className="text-sm text-slate-400">Your trusted partner for blessed Umrah journeys since 2010.</p>
          </div>
          
          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-base font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-slate-400 hover:text-white">Home</a></li>
              <li><a href="#packages" className="text-sm text-slate-400 hover:text-white">Packages</a></li>
              <li><a href="#services" className="text-sm text-slate-400 hover:text-white">Services</a></li>
              <li><a href="#about" className="text-sm text-slate-400 hover:text-white">About</a></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="text-base font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-2">
              <li><a href="#packages" className="text-sm text-slate-400 hover:text-white">Umrah Packages</a></li>
              <li><a href="#services" className="text-sm text-slate-400 hover:text-white">Visa Processing</a></li>
              <li><a href="#services" className="text-sm text-slate-400 hover:text-white">Hotel Booking</a></li>
              <li><a href="#services" className="text-sm text-slate-400 hover:text-white">Ziyarat Tours</a></li>
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div>
            <h3 className="text-base font-semibold text-white mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-white"><Facebook size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white"><Twitter size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white"><Instagram size={20} /></a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 border-t border-slate-700 pt-8 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Ahmad Travel Attock. All rights reserved. Licensed by Ministry of Religious Affairs, Government of Pakistan.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;