
import React from 'react';
import { User, Award, CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <div className="relative">
            <img
              src="https://picsum.photos/seed/workshop/800/1000"
              alt="PrintModify Workshop"
              className="rounded-3xl shadow-2xl"
            />
            <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-xl max-w-xs hidden md:block border border-neutral-100">
              <div className="flex items-center space-x-4 mb-4">
                <div className="bg-orange-100 p-3 rounded-full">
                  <Award className="w-6 h-6 text-orange-500" />
                </div>
                <span className="font-bold text-neutral-900">Certified Quality Specialist</span>
              </div>
              <p className="text-neutral-600 text-sm italic">
                "We don't just print products; we print your brand's reputation."
              </p>
              <div className="mt-4 font-bold text-neutral-900">- Jaideep Sharma</div>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <h2 className="text-orange-500 font-bold uppercase tracking-widest text-sm mb-4">
            About PrintModify
          </h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-neutral-900 mb-6 leading-tight">
            Crafting Quality Prints with Precision and Passion
          </h3>
          
          <div className="space-y-6 text-lg text-neutral-600">
            <p>
              Founded and managed by <strong>Jaideep Sharma</strong>, PrintModify is a premier destination for businesses and individuals seeking high-end custom printing solutions. 
            </p>
            <p>
              We focus on the intersection of modern technology and expert craftsmanship. By utilizing the latest DTF (Direct to Film) and Sublimation techniques, we ensure that every product leaving our facility meets the highest standards of durability and visual impact.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              'Premium print quality',
              'Long-lasting colors',
              'Competitive pricing',
              'On-time delivery',
              'Eco-friendly inks',
              'Dedicated support'
            ].map((value) => (
              <div key={value} className="flex items-center space-x-3 bg-white p-4 rounded-xl shadow-sm border border-neutral-100">
                <CheckCircle2 className="w-5 h-5 text-orange-500" />
                <span className="font-medium text-neutral-800">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
