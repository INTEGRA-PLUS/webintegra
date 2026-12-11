import React from 'react';
import { Head } from '@inertiajs/react';
import { MessageSquareWarning, Clock, ShieldCheck } from 'lucide-react';
import Navbar from '../Components/Home/Navbar';
import Footer from '../Components/Home/Footer';
import PageHeader from '../Components/Home/PageHeader';
import PqrsForm from '../Components/Pqrs/PqrsForm';

/**
 * PQRS Page - Peticiones, Quejas, Reclamos y Sugerencias (/pqrs).
 */
export default function Pqrs() {
  const notes = [
    { icon: Clock, title: 'Respuesta oportuna', text: 'Atendemos tu solicitud dentro de los términos de ley.' },
    { icon: ShieldCheck, title: 'Datos protegidos', text: 'Tu información se trata con total confidencialidad.' },
    { icon: MessageSquareWarning, title: 'Por WhatsApp', text: 'Tu solicitud llega directo a nuestro WhatsApp de atención.' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Head title="PQRS" />
      <Navbar />

      <PageHeader
        icon={MessageSquareWarning}
        eyebrow="Atención al usuario"
        title={<>PQRS</>}
        text="Peticiones, quejas, reclamos y sugerencias. Cuéntanos tu solicitud y la atenderemos."
      />

      {/* Formulario + notas */}
      <section className="bg-white px-4 pb-24 md:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-3">
          {/* Notas laterales */}
          <div className="space-y-6 lg:pt-4">
            {notes.map((note) => (
              <div
                key={note.title}
                className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
              >
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-tevesat-primary/5 text-tevesat-primary">
                  <note.icon size={20} strokeWidth={2.4} />
                </div>
                <div>
                  <h3 className="text-sm font-black text-tevesat-tertiary-dark">{note.title}</h3>
                  <p className="mt-0.5 text-xs font-medium text-gray-500">{note.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Formulario */}
          <div className="lg:col-span-2">
            <PqrsForm />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
