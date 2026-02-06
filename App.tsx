
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import WhyChooseUs from './components/WhyChooseUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PrintAdvisor from './components/PrintAdvisor';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-900 selection:bg-orange-200 selection:text-orange-900">
      <Navbar />
      
      <main>
        <section id="hero">
          <Hero />
        </section>

        <section id="about" className="py-20 bg-neutral-50">
          <About />
        </section>

        <section id="products" className="py-20">
          <Products />
        </section>

        <section id="why-us" className="py-20 bg-black text-white">
          <WhyChooseUs />
        </section>

        <section id="contact" className="py-20">
          <Contact />
        </section>
      </main>

      <Footer />
      
      {/* AI Assistant for Print Guidance */}
      <PrintAdvisor />
    </div>
  );
};

export default App;
