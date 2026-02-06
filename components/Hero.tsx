
import React from 'react';
import { ChevronRight, Printer, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative pt-20 overflow-hidden bg-white">
      {/* Abstract Background Decoration */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[800px] h-[800px] bg-orange-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 md:pt-32 md:pb-40 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-bold mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4" />
              <span>Premium Custom Printing Services</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-neutral-900 leading-[1.1] mb-8">
              Premium <span className="text-orange-500">DTF & Sublimation</span> Printing for Custom Products
            </h1>
            
            <p className="text-xl text-neutral-600 mb-10 max-w-2xl mx-auto lg:mx-0">
              High-quality prints • Fast delivery • Bulk & custom orders available for businesses, schools, and individuals.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-6">
              <a
                href="#contact"
                className="w-full sm:w-auto px-8 py-5 bg-orange-500 text-white text-lg font-bold rounded-2xl hover:bg-orange-600 transition-all flex items-center justify-center group shadow-xl shadow-orange-500/25"
              >
                Get a Quote
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#products"
                className="w-full sm:w-auto px-8 py-5 bg-neutral-100 text-neutral-900 text-lg font-bold rounded-2xl hover:bg-neutral-200 transition-all flex items-center justify-center"
              >
                View Products
              </a>
            </div>
            
            <div className="mt-12 flex items-center justify-center lg:justify-start space-x-8 text-neutral-400">
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl font-bold text-neutral-900">500+</span>
                <span className="text-sm">Happy Clients</span>
              </div>
              <div className="w-px h-8 bg-neutral-200"></div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl font-bold text-neutral-900">10k+</span>
                <span className="text-sm">Prints Delivered</span>
              </div>
              <div className="w-px h-8 bg-neutral-200"></div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl font-bold text-neutral-900">4.9/5</span>
                <span className="text-sm">Client Rating</span>
              </div>
            </div>
          </div>
          
          <div className="relative group">
            <div className="absolute inset-0 bg-orange-500/10 rounded-[3rem] blur-2xl group-hover:bg-orange-500/20 transition-all"></div>
            <div className="relative grid grid-cols-2 gap-4 animate-float">
              <div className="space-y-4">
                <img
                  src="https://picsum.photos/seed/shirt1/400/500"
                  alt="Printed T-shirt"
                  className="w-full rounded-3xl shadow-2xl object-cover h-[250px] transform hover:scale-105 transition-transform"
                />
                <img
                  src="https://picsum.photos/seed/mug1/400/400"
                  alt="Printed Mug"
                  className="w-full rounded-3xl shadow-2xl object-cover h-[200px] transform hover:scale-105 transition-transform"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img
                  src="https://picsum.photos/seed/bottle1/400/400"
                  alt="Printed Bottle"
                  className="w-full rounded-3xl shadow-2xl object-cover h-[200px] transform hover:scale-105 transition-transform"
                />
                <img
                  src="https://picsum.photos/seed/hoodie1/400/500"
                  alt="Printed Hoodie"
                  className="w-full rounded-3xl shadow-2xl object-cover h-[250px] transform hover:scale-105 transition-transform"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Hero;
