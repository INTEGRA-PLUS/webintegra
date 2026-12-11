import React from 'react';
import { Head } from '@inertiajs/react';
import { FileText, Download, ExternalLink, Clock, Landmark } from 'lucide-react';
import Navbar from '../Components/Home/Navbar';
import Footer from '../Components/Home/Footer';
import PageHeader from '../Components/Home/PageHeader';

/**
 * Documentos Page - Documentos regulatorios y formatos de la empresa (/documentos).
 * Los documentos de la empresa van en public/docs/ (o en el storage de Contabo).
 * Mientras Belcom no entregue el PDF, el href queda en null y la tarjeta se
 * muestra como "Próximamente" en lugar de un enlace roto.
 */
export default function Documentos() {
  const companyDocs = [
    { title: 'Contrato único de prestación de servicios', href: null },
    { title: 'Carta de suspensión de contrato de servicios de internet', href: null },
    { title: 'Formato de cesión de derechos', href: null },
    { title: 'Formato de solicitud de ampliación o cambio de plan', href: null },
    { title: 'Procedimiento de solicitudes y PQRS', href: null },
    { title: 'Política de neutralidad en internet', href: null },
    { title: 'Autorización para el tratamiento de datos personales', href: null },
    { title: 'Política de facturación, recaudo, suspensión y reconexión del servicio', href: null },
    { title: 'Política de protección de datos personales', href: null },
    { title: 'Guía de acuerdo de nivel de servicio (SLA)', href: null },
    { title: 'Protocolo de seguridad de la información', href: null },
    { title: 'Sistema de políticas y gestión de seguridad de la información', href: null },
    { title: 'Acciones para la gestión de tráfico del usuario', href: null },
    { title: 'Guía de seguridad en la red para usuarios', href: null },
    { title: 'Control parental', href: null },
    { title: 'Sistema de políticas y gestión de seguridad de la red', href: null },
    { title: 'Condiciones de calidad del servicio de internet', href: null },
  ];

  // Normas vigentes del sector (enlaces oficiales comprobados en dic. 2026).
  const laws = [
    {
      title: 'Ley 1341 de 2009',
      description: 'Marco general del sector TIC en Colombia (modificada por la Ley 1978 de 2019).',
      href: 'https://normograma.mintic.gov.co/mintic/compilacion/docs/ley_1341_2009.htm',
    },
    {
      title: 'Resolución CRC 5050 de 2016',
      description: 'Compilación de la regulación de la CRC: régimen de protección de los usuarios, calidad y neutralidad de red.',
      href: 'https://normograma.crcom.gov.co/crc/compilacion/docs/resolucion_crc_5050_2016.htm',
    },
    {
      title: 'Resolución CRC 5111 de 2017',
      description: 'Régimen de protección de los derechos de los usuarios de servicios de comunicaciones.',
      href: 'https://www.crcom.gov.co/sites/default/files/normatividad/00005111.pdf',
    },
    {
      title: 'Resolución CRC 3502 de 2011',
      description: 'Condiciones regulatorias de la neutralidad en internet.',
      href: 'https://www.crcom.gov.co/sites/default/files/normatividad/00003502.pdf',
    },
    {
      title: 'Ley 679 de 2001',
      description: 'Estatuto para prevenir y contrarrestar la explotación, la pornografía y el turismo sexual con menores de edad.',
      href: 'https://normograma.mintic.gov.co/mintic/compilacion/docs/pdf/ley_0679_2001.pdf',
    },
    {
      title: 'Ley 1581 de 2012',
      description: 'Régimen general de protección de datos personales.',
      href: 'https://normograma.mintic.gov.co/mintic/compilacion/docs/ley_1581_2012.htm',
    },
    {
      title: 'Ley 1480 de 2011',
      description: 'Estatuto del Consumidor.',
      href: 'https://normograma.mintic.gov.co/mintic/compilacion/docs/ley_1480_2011.htm',
    },
    {
      title: 'Ley 2108 de 2021',
      description: 'Ley de internet como servicio público esencial y universal.',
      href: 'https://normograma.mintic.gov.co/mintic/compilacion/docs/pdf/ley_2108_2021.pdf',
    },
    {
      title: 'Compilación normativa del Sector TIC',
      description: 'Normograma completo del Ministerio de Tecnologías de la Información y las Comunicaciones.',
      href: 'https://normograma.mintic.gov.co/mintic/compilacion/compilacion_normativa_sector_tic.html',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Head title="Documentos" />
      <Navbar />

      <PageHeader
        icon={FileText}
        eyebrow="Centro de documentación"
        title={<>Documentos</>}
        text="Contratos, formatos, políticas y la normativa TIC que rige la prestación de nuestros servicios."
      />

      {/* Documentos y formatos de la empresa */}
      <section className="bg-white px-4 pb-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-black uppercase tracking-tight text-tevesat-tertiary-dark md:text-4xl">
              Documentos y <span className="italic text-tevesat-primary">Formatos</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {companyDocs.map((doc) => (
              <div
                key={doc.title}
                className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-25px_rgba(0,0,0,0.25)]"
              >
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-tevesat-primary/5 text-tevesat-primary">
                  <FileText size={20} strokeWidth={2.4} />
                </div>
                <p className="flex-1 text-sm font-bold leading-snug text-tevesat-tertiary-dark">
                  {doc.title}
                </p>
                {doc.href ? (
                  <a
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-tevesat-primary text-white shadow-lg shadow-tevesat-primary/20 transition-all duration-300 hover:scale-110 hover:bg-tevesat-primary-light"
                    title="Descargar"
                  >
                    <Download size={17} strokeWidth={2.4} />
                  </a>
                ) : (
                  <span
                    className="flex h-10 flex-shrink-0 items-center gap-1.5 rounded-xl border border-gray-200 bg-gray-50 px-3 text-[9px] font-black uppercase tracking-widest text-gray-400"
                    title="Documento en actualización"
                  >
                    <Clock size={13} />
                    Próximamente
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leyes y normativa TIC */}
      <section className="border-t border-gray-100 bg-gray-50 px-4 py-20 md:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-14 text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-tevesat-primary/20 bg-tevesat-primary/5 px-5 py-2">
              <Landmark size={16} className="text-tevesat-primary" />
              <span className="text-xs font-black uppercase tracking-[0.3em] text-tevesat-primary">
                Marco Legal
              </span>
            </div>
            <h2 className="text-3xl font-black uppercase tracking-tight text-tevesat-tertiary-dark md:text-4xl">
              Leyes y <span className="italic text-tevesat-primary">Normativa TIC</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base font-medium text-gray-500">
              Normativa colombiana que regula el sector de las telecomunicaciones,
              con enlaces de descarga a las fuentes oficiales.
            </p>
          </div>

          <div className="space-y-5">
            {laws.map((law) => (
              <div
                key={law.title}
                className="flex flex-col gap-5 rounded-3xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_25px_60px_-30px_rgba(0,0,0,0.3)] md:flex-row md:items-center"
              >
                <div className="flex-1">
                  <h3 className="text-lg font-black uppercase tracking-tight text-tevesat-tertiary-dark">
                    {law.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-gray-500">
                    {law.description}
                  </p>
                </div>
                <a
                  href={law.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-shrink-0 items-center justify-center gap-2 rounded-2xl bg-tevesat-primary px-8 py-4 text-xs font-black uppercase tracking-[0.2em] text-white shadow-lg shadow-tevesat-primary/20 transition-all duration-300 hover:scale-105 hover:bg-tevesat-primary-light"
                >
                  Descargar
                  <ExternalLink size={14} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
