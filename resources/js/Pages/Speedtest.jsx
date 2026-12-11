import React from 'react';
import { Head } from '@inertiajs/react';
import { Gauge } from 'lucide-react';
import Navbar from '../Components/Home/Navbar';
import Footer from '../Components/Home/Footer';
import PageHeader from '../Components/Home/PageHeader';
import SpeedTest from '../Components/SpeedTest/SpeedTest';

/**
 * Speedtest Page - Test de velocidad (/speedtest).
 */
export default function Speedtest() {
  return (
    <div className="min-h-screen bg-white">
      <Head title="Test de Velocidad" />
      <Navbar />

      <PageHeader
        icon={Gauge}
        eyebrow="Test de velocidad"
        title={<>Mide tu <span className="text-gradient-brand">velocidad real</span></>}
        text="Comprueba en segundos la descarga, la subida y la latencia de tu conexión. Para resultados precisos, conéctate por cable y cierra otras descargas."
      />

      <section className="relative bg-white px-4 py-20 md:px-8">
        <SpeedTest />
      </section>

      <Footer />
    </div>
  );
}
