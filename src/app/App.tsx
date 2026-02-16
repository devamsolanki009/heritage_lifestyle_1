import React from 'react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Problem } from './components/Problem';
import { Innovation } from './components/Innovation';
import { Products } from './components/Products';
import { Audience } from './components/Audience';
import { Pricing } from './components/Pricing';
import { Team } from './components/Team';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <Problem />
      <Innovation />
      <Products />
      <Audience />
      <Pricing />
      <Team />
      <Contact />
      <Footer />
    </div>
  );
}
