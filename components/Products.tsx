
import React, { useState } from 'react';
import { DTF_PRODUCTS, SUBLIMATION_PRODUCTS } from '../constants';
import { ShoppingCart, ExternalLink, Zap, Droplets } from 'lucide-react';

const Products: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'DTF' | 'Sublimation'>('DTF');

  const products = activeTab === 'DTF' ? DTF_PRODUCTS : SUBLIMATION_PRODUCTS;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold text-neutral-900 mb-4">
          Our Premium Services
        </h2>
        <p className="text-xl text-neutral-500 max-w-2xl mx-auto">
          Explore our wide range of custom-printed products using the best industry techniques.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row justify-center mb-12 space-y-4 sm:space-y-0 sm:space-x-4">
        <button
          onClick={() => setActiveTab('DTF')}
          className={`flex items-center justify-center space-x-2 px-8 py-4 rounded-2xl font-bold text-lg transition-all ${
            activeTab === 'DTF'
              ? 'bg-neutral-900 text-white shadow-xl ring-4 ring-orange-500/20'
              : 'bg-white text-neutral-500 hover:bg-neutral-50 border border-neutral-200'
          }`}
        >
          <Zap className={`w-5 h-5 ${activeTab === 'DTF' ? 'text-orange-500' : 'text-neutral-400'}`} />
          <span>DTF Printing</span>
        </button>
        <button
          onClick={() => setActiveTab('Sublimation')}
          className={`flex items-center justify-center space-x-2 px-8 py-4 rounded-2xl font-bold text-lg transition-all ${
            activeTab === 'Sublimation'
              ? 'bg-neutral-900 text-white shadow-xl ring-4 ring-orange-500/20'
              : 'bg-white text-neutral-500 hover:bg-neutral-50 border border-neutral-200'
          }`}
        >
          <Droplets className={`w-5 h-5 ${activeTab === 'Sublimation' ? 'text-orange-500' : 'text-neutral-400'}`} />
          <span>Sublimation</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="group bg-white rounded-3xl border border-neutral-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col"
          >
            <div className="relative aspect-square overflow-hidden bg-neutral-100">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  activeTab === 'DTF' ? 'bg-orange-500 text-white' : 'bg-blue-500 text-white'
                }`}>
                  {product.category}
                </span>
              </div>
            </div>
            
            <div className="p-6 flex-grow flex flex-col">
              <h3 className="text-xl font-bold text-neutral-900 mb-2 group-hover:text-orange-500 transition-colors">
                {product.name}
              </h3>
              <p className="text-neutral-500 text-sm mb-6 flex-grow">
                {product.description}
              </p>
              <div className="flex items-center space-x-3">
                <a
                  href="#contact"
                  className="flex-1 bg-neutral-900 text-white text-center py-3 rounded-xl font-bold text-sm hover:bg-orange-500 transition-colors flex items-center justify-center space-x-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Order Now</span>
                </a>
                <button className="p-3 bg-neutral-100 rounded-xl hover:bg-neutral-200 transition-colors text-neutral-600">
                  <ExternalLink className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <p className="text-neutral-400 font-medium italic">
          Need a custom quote for a product not listed? 
          <a href="#contact" className="ml-1 text-orange-500 hover:underline">Contact us today.</a>
        </p>
      </div>
    </div>
  );
};

export default Products;
