
import React from 'react';
import { BENEFITS } from '../constants';

const WhyChooseUs: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-orange-500 font-bold uppercase tracking-widest text-sm mb-4">
            Our Advantage
          </h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-8">
            Why Leading Brands Trust <span className="text-orange-500">PrintModify</span>
          </h3>
          <p className="text-neutral-400 text-lg mb-12">
            We've spent years perfecting our printing workflows to provide the most durable, vibrant, and cost-effective solutions in the market.
          </p>

          <div className="grid sm:grid-cols-2 gap-8">
            {BENEFITS.map((benefit, index) => (
              <div key={index} className="space-y-4">
                <div className="bg-neutral-800 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg border border-neutral-700">
                  {benefit.icon}
                </div>
                <h4 className="text-xl font-bold text-white">{benefit.title}</h4>
                <p className="text-neutral-500 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-4 bg-orange-500/20 rounded-[3rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="relative space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-neutral-900 border border-neutral-800 p-8 rounded-3xl transform hover:-translate-y-2 transition-transform shadow-2xl">
                <div className="text-4xl font-black text-orange-500 mb-2">99%</div>
                <div className="text-neutral-300 font-bold">Client Satisfaction</div>
                <div className="mt-4 text-xs text-neutral-500 uppercase tracking-widest">Based on verified reviews</div>
              </div>
              <div className="bg-neutral-900 border border-neutral-800 p-8 rounded-3xl translate-y-8 transform hover:translate-y-6 transition-transform shadow-2xl">
                <div className="text-4xl font-black text-orange-500 mb-2">24h</div>
                <div className="text-neutral-300 font-bold">Turnaround Time</div>
                <div className="mt-4 text-xs text-neutral-500 uppercase tracking-widest">On select priority orders</div>
              </div>
            </div>
            <div className="bg-neutral-900 border border-neutral-800 p-10 rounded-3xl shadow-2xl">
              <div className="flex items-center space-x-6">
                <div className="w-16 h-16 rounded-full bg-orange-500 flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-orange-500/30">
                  P
                </div>
                <div>
                  <h5 className="text-white font-bold text-lg">Custom Branding for Businesses</h5>
                  <p className="text-neutral-500 text-sm mt-1">Wholesale pricing for resellers and agencies.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;
