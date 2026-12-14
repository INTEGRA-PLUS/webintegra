import React, { useState } from 'react';
import { MessageSquareWarning, FileText, AlertCircle, Lightbulb, CheckCircle, Send } from 'lucide-react';
import empresa, { waLink } from '../../config/empresa';

/**
 * PqrsForm - Formulario de PQRS (Peticiones, Quejas, Reclamos y Sugerencias).
 *
 * El sitio no tiene todavía un servicio que reciba la PQRS (correo o ERP), así
 * que al enviar se abre WhatsApp de la empresa con la solicitud ya redactada:
 * el usuario la envía y queda constancia en el chat. La pantalla final lo dice
 * tal cual, sin dar por radicado algo que no llegó a ningún lado.
 * Cuando exista un endpoint, reemplazar el bloque de WhatsApp en handleSubmit.
 */

const TYPES = [
  { value: 'peticion', label: 'Petición', icon: FileText },
  { value: 'queja', label: 'Queja', icon: MessageSquareWarning },
  { value: 'reclamo', label: 'Reclamo', icon: AlertCircle },
  { value: 'sugerencia', label: 'Sugerencia', icon: Lightbulb },
];

export default function PqrsForm() {
  const [form, setForm] = useState({
    tipo: 'peticion',
    nombre: '',
    documento: '',
    email: '',
    telefono: '',
    municipio: empresa.municipios[0],
    direccion: '',
    asunto: '',
    autoriza: false,
    mensaje: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const validate = () => {
    if (!form.nombre.trim()) return 'El nombre es requerido';
    if (!form.documento.trim()) return 'El número de documento es requerido';
    if (!form.email.trim() || !form.email.includes('@')) return 'Ingresa un correo válido';
    if (!form.telefono.trim()) return 'El teléfono es requerido';
    if (!form.direccion.trim()) return 'Indica una dirección de notificación (física o correo)';
    if (!form.asunto.trim()) return 'El asunto es requerido';
    if (!form.mensaje.trim()) return 'Cuéntanos tu solicitud en el mensaje';
    if (!form.autoriza) return 'Debes autorizar el tratamiento de tus datos para radicar la solicitud';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    setError('');
    const tipo = TYPES.find((t) => t.value === form.tipo)?.label || 'Solicitud';
    const texto = [
      `PQRS – ${tipo}`,
      `Nombre: ${form.nombre}`,
      `Documento: ${form.documento}`,
      `Correo: ${form.email}`,
      `Teléfono: ${form.telefono}`,
      `Municipio: ${form.municipio}`,
      `Dirección de notificación: ${form.direccion}`,
      `Asunto: ${form.asunto}`,
      '',
      form.mensaje,
    ].join('\n');
    window.open(waLink(texto), '_blank', 'noopener');
    setSubmitted(true);
  };

  const inputClass =
    'w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 text-sm font-bold text-tevesat-tertiary-dark placeholder-gray-400 transition-all focus:border-tevesat-primary focus:outline-none focus:ring-2 focus:ring-tevesat-primary/20';
  const labelClass = 'mb-1.5 block text-[10px] font-black uppercase tracking-widest text-gray-400';

  if (submitted) {
    return (
      <div className="rounded-[2.5rem] border border-gray-100 bg-white p-12 text-center shadow-[0_40px_90px_-30px_rgba(0,0,0,0.25)]">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-tevesat-primary/10">
          <CheckCircle size={40} className="text-tevesat-primary" />
        </div>
        <h3 className="text-2xl font-black uppercase tracking-tight text-tevesat-tertiary-dark">
          Último paso: envíala por WhatsApp
        </h3>
        <p className="mx-auto mt-3 max-w-md font-medium text-gray-500">
          Abrimos WhatsApp con tu {TYPES.find((t) => t.value === form.tipo)?.label.toLowerCase()} ya
          escrita. Pulsa <strong>Enviar</strong> en el chat para radicarla. Si no se abrió, escríbenos
          al {empresa.whatsapp} o a {empresa.correo}.
        </p>
        <a
          href={waLink(`PQRS – ${form.asunto}`)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex rounded-2xl bg-tevesat-ink px-6 py-3 font-bold text-white hover:bg-tevesat-primary"
        >
          Abrir WhatsApp de nuevo
        </a>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-[2.5rem] border border-gray-100 bg-white p-8 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.25)] md:p-10">
      <div className="absolute left-0 top-0 h-full w-2 bg-tevesat-primary" />

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="rounded-xl border-l-4 border-tevesat-primary bg-tevesat-primary/5 px-4 py-3 text-sm font-bold text-tevesat-primary">
            ⚠️ {error}
          </div>
        )}

        {/* Tipo de solicitud */}
        <div>
          <label className={labelClass}>Tipo de solicitud</label>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {TYPES.map((t) => {
              const active = form.tipo === t.value;
              return (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, tipo: t.value }))}
                  className={`flex flex-col items-center gap-2 rounded-2xl border-2 p-4 transition-all duration-300 ${
                    active
                      ? 'border-tevesat-primary bg-tevesat-primary/5'
                      : 'border-gray-100 bg-white hover:border-tevesat-primary/40'
                  }`}
                >
                  <t.icon
                    size={22}
                    className={active ? 'text-tevesat-primary' : 'text-gray-400'}
                    strokeWidth={2.4}
                  />
                  <span
                    className={`text-xs font-black uppercase tracking-wider ${
                      active ? 'text-tevesat-primary' : 'text-gray-500'
                    }`}
                  >
                    {t.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label className={labelClass}>Nombre completo</label>
            <input
              type="text"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              placeholder="Alejandro Rodríguez"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Número de documento</label>
            <input
              type="text"
              name="documento"
              value={form.documento}
              onChange={handleChange}
              placeholder="C.C. 1234567890"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label className={labelClass}>Correo electrónico</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="correo@ejemplo.com"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Teléfono</label>
            <input
              type="tel"
              name="telefono"
              value={form.telefono}
              onChange={handleChange}
              placeholder="300 000 0000"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="pqrs-municipio">Municipio</label>
            <select id="pqrs-municipio" name="municipio" value={form.municipio} onChange={handleChange} className={inputClass}>
              {empresa.cobertura.map((m) => (
                <option key={m.nombre} value={m.nombre}>{m.nombre} ({m.departamento}){m.proximamente ? ' · próximamente' : ''}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="pqrs-direccion">Dirección de notificación</label>
            <input
              id="pqrs-direccion"
              type="text"
              name="direccion"
              value={form.direccion}
              onChange={handleChange}
              placeholder="Vereda, finca o dirección; o tu correo"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Asunto</label>
          <input
            type="text"
            name="asunto"
            value={form.asunto}
            onChange={handleChange}
            placeholder="Resumen breve de tu solicitud"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Mensaje</label>
          <textarea
            name="mensaje"
            value={form.mensaje}
            onChange={handleChange}
            rows="4"
            placeholder="Describe con detalle tu petición, queja, reclamo o sugerencia..."
            className={`${inputClass} resize-none`}
          ></textarea>
        </div>

        <label className="flex items-start gap-3 text-sm text-gray-500">
          <input
            type="checkbox"
            name="autoriza"
            checked={form.autoriza}
            onChange={handleChange}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 text-tevesat-primary focus:ring-tevesat-primary"
          />
          <span>
            Autorizo a {empresa.razonSocial} a tratar mis datos personales para atender esta solicitud,
            según su{' '}
            <a href="/normatividad#datos" target="_blank" rel="noopener noreferrer" className="font-semibold text-tevesat-primary underline">
              política de tratamiento de datos
            </a>{' '}
            (Ley 1581 de 2012).
          </span>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-tevesat-primary py-5 text-xs font-black uppercase tracking-[0.2em] text-white shadow-xl shadow-tevesat-primary/30 transition-all duration-300 hover:bg-tevesat-primary-light disabled:opacity-50"
        >
          {loading ? 'Abriendo WhatsApp...' : 'Enviar por WhatsApp'}
          {!loading && <Send size={16} />}
        </button>

        <p className="text-center text-[11px] font-medium text-gray-400">
          Respondemos en un plazo máximo de 15 días hábiles desde el día siguiente a la radicación.
        </p>
      </form>
    </div>
  );
}
