import React from 'react';
import { Head } from '@inertiajs/react';
import Navbar from '../Components/Home/Navbar';
import Hero from '../Components/Home/Hero';
import PlansPreview from '../Components/Home/PlansPreview';
import Coverage from '../Components/Home/Coverage';
import Steps from '../Components/Home/Steps';
import About from '../Components/Home/About';
import SpeedBand from '../Components/Home/SpeedBand';
import Faq from '../Components/Home/Faq';
import FinalCta from '../Components/Home/FinalCta';
import Footer from '../Components/Home/Footer';

/**
 * Home - Página de inicio.
 * Alterna secciones oscuras (tecnología: partículas, globo, red) y claras
 * (lectura: planes, pasos, nosotros, preguntas).
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Head title="Internet rural" />
      <Navbar />
      <main>
        <Hero />
        <PlansPreview />
        <Coverage />
        <Steps />
        <About />
        <SpeedBand />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
