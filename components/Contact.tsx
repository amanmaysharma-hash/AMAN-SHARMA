
import React, { useState } from 'react';
import { Send, MessageCircle, Phone, Mail, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    productType: 'DTF Printing',
    quantity: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you ${formState.name}! We will contact you soon.`);
    setFormState({ name: '', phone: '', productType: 'DTF Printing', quantity: '', message: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold text-neutral-900 mb-4">
          Let’s Print Your Ideas into Reality
        </h2>
        <p className="text-xl text-neutral-500">
          Ready to start your project? Get in touch for an instant quote.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-orange-500 rounded-3xl p-10 text-white shadow-2xl shadow-orange-500/20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-1/4 -translate-y-1/4 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-64 h-64" />
            </div>
            <h3 className="text-3xl font-bold mb-6 relative">Quick Support</h3>
            <p className="text-orange-50 mb-8 relative">
              Have questions? Our team is available on WhatsApp for instant discussions and pricing details.
            </p>
            <a
              href="https://wa.me/your-number"
              className="inline-flex items-center space-x-3 bg-white text-orange-500 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-neutral-100 transition-all relative"
            >
              <MessageCircle className="w-6 h-6" />
              <span>Contact on WhatsApp</span>
            </a>
          </div>

          <div className="bg-white border border-neutral-100 rounded-3xl p-10 shadow-sm space-y-6">
            <div className="flex items-center space-x-4">
              <div className="bg-neutral-100 p-3 rounded-xl">
                <Phone className="w-6 h-6 text-orange-500" />
              </div>
              <div>
                <div className="text-sm text-neutral-400 uppercase font-bold tracking-widest">Call Us</div>
                <div className="text-lg font-bold text-neutral-900">+91 98765 43210</div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-neutral-100 p-3 rounded-xl">
                <Mail className="w-6 h-6 text-orange-500" />
              </div>
              <div>
                <div className="text-sm text-neutral-400 uppercase font-bold tracking-widest">Email Us</div>
                <div className="text-lg font-bold text-neutral-900">hello@printmodify.com</div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-neutral-100 p-3 rounded-xl">
                <MapPin className="w-6 h-6 text-orange-500" />
              </div>
              <div>
                <div className="text-sm text-neutral-400 uppercase font-bold tracking-widest">Visit Us</div>
                <div className="text-lg font-bold text-neutral-900">Main Market, New Delhi, India</div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white border border-neutral-100 rounded-3xl p-10 shadow-xl">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-bold text-neutral-700 mb-2">Your Name</label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-5 py-4 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-neutral-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={formState.phone}
                  onChange={(e) => setFormState({...formState, phone: e.target.value})}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-5 py-4 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all"
                  placeholder="+91 00000 00000"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-bold text-neutral-700 mb-2">Product Type</label>
                <select
                  value={formState.productType}
                  onChange={(e) => setFormState({...formState, productType: e.target.value})}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-5 py-4 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all"
                >
                  <option>DTF Printing</option>
                  <option>Sublimation Bottles</option>
                  <option>Sublimation Mugs</option>
                  <option>Custom Hoodies</option>
                  <option>Corporate Gifting</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-neutral-700 mb-2">Approx. Quantity</label>
                <input
                  type="number"
                  required
                  value={formState.quantity}
                  onChange={(e) => setFormState({...formState, quantity: e.target.value})}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-5 py-4 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all"
                  placeholder="e.g. 50"
                />
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-sm font-bold text-neutral-700 mb-2">Your Message</label>
              <textarea
                rows={4}
                value={formState.message}
                onChange={(e) => setFormState({...formState, message: e.target.value})}
                className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-5 py-4 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all resize-none"
                placeholder="Tell us about your custom printing requirements..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-neutral-900 text-white py-5 rounded-2xl font-bold text-xl hover:bg-orange-500 transition-all flex items-center justify-center space-x-3 shadow-xl shadow-black/5 group"
            >
              <span>Get Instant Quote</span>
              <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
