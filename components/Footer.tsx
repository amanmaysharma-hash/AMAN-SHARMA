
import React from 'react';
import { Printer, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-950 text-neutral-400 py-16 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="bg-orange-500 p-2 rounded-lg">
                <Printer className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-white">
                Print<span className="text-orange-500">Modify</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Premium DTF & Sublimation printing services for businesses, resellers, and individuals. Managed by Jaideep Sharma.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-orange-500 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-orange-500 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-orange-500 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-orange-500 transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Services</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-orange-500 transition-colors">DTF T-Shirt Printing</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Sublimation Mugs</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Corporate Gifting</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Bulk Transfers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Company</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#about" className="hover:text-orange-500 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Pricing Plans</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Newsletter</h4>
            <p className="text-sm mb-6">Stay updated with our latest print designs and bulk offers.</p>
            <form className="relative">
              <input
                type="email"
                placeholder="Enter email"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-5 py-3 text-sm focus:border-orange-500 outline-none transition-all"
              />
              <button className="absolute right-2 top-2 bg-orange-500 text-white px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-orange-600 transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-neutral-900 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs">
          <p>© 2024 PrintModify. All rights reserved.</p>
          <p className="font-bold text-neutral-300 tracking-wider uppercase">
            Owned & Managed by <span className="text-orange-500">Jaideep Sharma</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
