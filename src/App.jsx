import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Organization from './components/Organization';
import Divisions from './components/Divisions';
import Highlights from './components/Highlights';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      <Navbar />
      <Hero />
      <Organization />
      <Divisions />
      <Highlights />
      <CallToAction />
      <Footer />
    </div>
  );
}

export default App;
