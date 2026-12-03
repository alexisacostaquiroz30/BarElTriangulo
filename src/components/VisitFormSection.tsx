import { useState, type FormEvent } from 'react';
import { Check, ArrowRight, ExternalLink, Clock, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/reviews';

interface ReservationFormState {
  nombre: string;
  telefono: string;
  fecha: string;
  hora: string;
  personas: string;
  zonaPreferida: 'Salón interior' | 'Terraza';
  comentarios: string;
}

function getDefaultOpenDate(): string {
  const date = new Date();
  if (date.getDay() === 0) {
    date.setDate(date.getDate() + 1);
  }
  return date.toISOString().split('T')[0];
}

const INITIAL_STATE: ReservationFormState = {
  nombre: '',
  telefono: '',
  fecha: getDefaultOpenDate(),
  hora: '09:00',
  personas: '2 personas',
  zonaPreferida: 'Terraza',
  comentarios: '',
};

const TIME_SLOTS = [
  '06:30',
  '08:00',
  '09:00',
  '10:30',
  '13:30',
  '14:30',
  '20:30',
  '21:30',
  '22:30',
];

const PARTY_OPTIONS = [
  '1 persona',
  '2 personas',
  '3–4 personas',
  '5–6 personas',
  '7 o más personas',
];

export function VisitFormSection() {
  const [form, setForm] = useState<ReservationFormState>(INITIAL_STATE);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<ReservationFormState | null>(null);

  function isSunday(dateStr: string): boolean {
    if (!dateStr) return false;
    const [year, month, day] = dateStr.split('-').map(Number);
    const localDate = new Date(year, month - 1, day);
    return localDate.getDay() === 0;
  }

  function validatePhone(value: string): boolean {
    const digitsOnly = value.replace(/[\s+\-()]/g, '');
    return /^\d{7,15}$/.test(digitsOnly);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (form.nombre.trim().length < 2) {
      setError('Indícanos tu nombre para anotar la reserva.');
      return;
    }
    if (!validatePhone(form.telefono)) {
      setError('Introduce un número de teléfono válido (al menos 7 dígitos).');
      return;
    }
    if (!form.fecha) {
      setError('Elige una fecha para tu visita.');
      return;
    }
    if (isSunday(form.fecha)) {
      setError('Los domingos permanecemos cerrados. Elige cualquier día de lunes a sábado.');
      return;
    }
    setError(null);
    setSubmitted({ ...form });
  }

  function handleReset() {
    setForm({ ...INITIAL_STATE, fecha: getDefaultOpenDate() });
    setSubmitted(null);
    setError(null);
  }

  return (
    <section
      id="reservas"
      className="relative py-16 sm:py-24 bg-[#16100D] text-[#FAF6EE] overflow-hidden"
    >
      {/* Atmospheric subtle bar backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20 bg-cover bg-center"
        style={{
          backgroundImage: `url('/src/assets/images/barra_cafe_servicio_1796314763228.jpg')`,
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#16100D]/90 via-[#16100D]/85 to-[#120C0A]/95"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Restaurant hours board & practical info */}
          <div id="horarios" className="lg:col-span-6 space-y-7">
            <div>
              <p className="text-xs font-semibold text-[#E5A93C] tracking-wide mb-2">
                {BUSINESS_INFO.direccion} · {BUSINESS_INFO.codigoPostal} {BUSINESS_INFO.localidad}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF6EE] tracking-tight [text-wrap:balance]">
                Te esperamos desde las seis de la mañana
              </h2>
            </div>

            <p className="text-base text-[#E2D8C8] leading-relaxed tracking-[0.01em] max-w-xl">
              Ven a desayunar temprano sin esperas o reserva mesa en el salón o la terraza para
              comer tapas en buena compañía. {BUSINESS_INFO.noDisponible}
            </p>

            {/* Restaurant Schedule Board */}
            <div className="bg-[#221814]/90 border border-white/10 rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#E5A93C] tracking-wide">
                <Clock className="w-4 h-4" aria-hidden="true" />
                <span>Horario del bar</span>
              </div>
              <dl className="space-y-2.5 text-sm tabular-nums">
                {BUSINESS_INFO.horariosLista.map((row) => (
                  <div
                    key={row.dias}
                    className="flex items-baseline justify-between gap-4 pb-2 border-b border-white/10 last:border-b-0 last:pb-0"
                  >
                    <dt className="text-[#E2D8C8]">{row.dias}</dt>
                    <dd className="font-semibold text-[#FAF6EE]">{row.horas}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div>
                <dt className="text-xs font-semibold text-[#E5A93C]">Accesibilidad</dt>
                <dd className="text-sm text-[#FAF6EE] mt-1 leading-relaxed tracking-[0.01em]">
                  {BUSINESS_INFO.accesibilidad.join(' · ')}.
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#E5A93C]">Pagos aceptados</dt>
                <dd className="text-sm text-[#FAF6EE] mt-1 leading-relaxed tracking-[0.01em]">
                  {BUSINESS_INFO.metodosPago.join(' · ')}.
                </dd>
              </div>
              <div className="sm:col-span-2">
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5C56B] hover:text-white underline underline-offset-4 transition-colors"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Abrir {BUSINESS_INFO.direccion} en Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </dl>
          </div>

          {/* Right column: Elevated Reservation Card */}
          <div className="lg:col-span-6">
            <div className="bg-[#FAF6EE] text-[#1E1713] rounded-xl p-6 sm:p-8 border border-[#E5DAC8] shadow-2xl">
              {submitted ? (
                <div className="space-y-5 py-4">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#9E2A2B] text-white">
                    <Check className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#1E1713]">
                      Mesa solicitada, {submitted.nombre}
                    </h3>
                    <p className="text-sm text-[#574C43] mt-2 leading-relaxed tabular-nums">
                      Hemos registrado tu solicitud para{' '}
                      <span className="font-semibold text-[#1E1713]">{submitted.personas}</span> el{' '}
                      <span className="font-semibold text-[#1E1713]">{submitted.fecha}</span> a las{' '}
                      <span className="font-semibold text-[#1E1713]">{submitted.hora}</span> en{' '}
                      <span className="font-semibold text-[#1E1713]">{submitted.zonaPreferida}</span>.
                    </p>
                    <p className="text-xs text-[#6B5E52] mt-2 tabular-nums">
                      Teléfono de contacto: {submitted.telefono}
                    </p>
                    {submitted.comentarios.trim() ? (
                      <p className="text-xs text-[#6B5E52] mt-3 pt-3 border-t border-[#E5DAC8]">
                        Comentarios: “{submitted.comentarios.trim()}”
                      </p>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2.5 text-sm font-semibold text-[#1E1713] bg-[#EFE7D8] hover:bg-[#E2D6C1] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Hacer otra reserva
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#1E1713]">
                      Reservar mesa en Bar el Triángulo
                    </h3>
                    <p className="text-sm text-[#574C43] mt-1">
                      Para desayunos, tapeo o cenas de lunes a sábado en salón o terraza.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="res-nombre"
                        className="block text-xs font-semibold text-[#1E1713] mb-1.5"
                      >
                        Nombre
                      </label>
                      <input
                        id="res-nombre"
                        type="text"
                        required
                        value={form.nombre}
                        onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                        placeholder="Ej. Aracely"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8CEBC] rounded-lg text-[#1E1713] placeholder:text-[#968779] focus:outline-none focus:border-[#9E2A2B] focus:ring-1 focus:ring-[#9E2A2B]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="res-telefono"
                        className="block text-xs font-semibold text-[#1E1713] mb-1.5"
                      >
                        Teléfono
                      </label>
                      <input
                        id="res-telefono"
                        type="tel"
                        required
                        value={form.telefono}
                        onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                        placeholder="Ej. 600 123 456"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8CEBC] rounded-lg text-[#1E1713] placeholder:text-[#968779] focus:outline-none focus:border-[#9E2A2B] focus:ring-1 focus:ring-[#9E2A2B] tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="res-fecha"
                        className="block text-xs font-semibold text-[#1E1713] mb-1.5"
                      >
                        Fecha (L–S)
                      </label>
                      <input
                        id="res-fecha"
                        type="date"
                        required
                        value={form.fecha}
                        onChange={(e) => setForm({ ...form, fecha: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8CEBC] rounded-lg text-[#1E1713] focus:outline-none focus:border-[#9E2A2B] focus:ring-1 focus:ring-[#9E2A2B] tabular-nums"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="res-hora"
                        className="block text-xs font-semibold text-[#1E1713] mb-1.5"
                      >
                        Hora
                      </label>
                      <select
                        id="res-hora"
                        value={form.hora}
                        onChange={(e) => setForm({ ...form, hora: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8CEBC] rounded-lg text-[#1E1713] focus:outline-none focus:border-[#9E2A2B] focus:ring-1 focus:ring-[#9E2A2B] tabular-nums"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="res-personas"
                        className="block text-xs font-semibold text-[#1E1713] mb-1.5"
                      >
                        Personas
                      </label>
                      <select
                        id="res-personas"
                        value={form.personas}
                        onChange={(e) => setForm({ ...form, personas: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8CEBC] rounded-lg text-[#1E1713] focus:outline-none focus:border-[#9E2A2B] focus:ring-1 focus:ring-[#9E2A2B] tabular-nums"
                      >
                        {PARTY_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-[#1E1713] mb-1.5">
                        Zona preferida
                      </span>
                      <div className="grid grid-cols-2 gap-1 p-1 bg-[#EFE7D8] rounded-lg border border-[#E0D6C3]">
                        {(['Terraza', 'Salón interior'] as const).map((zona) => (
                          <button
                            key={zona}
                            type="button"
                            onClick={() => setForm({ ...form, zonaPreferida: zona })}
                            className={`py-2 px-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                              form.zonaPreferida === zona
                                ? 'bg-[#16100D] text-[#FAF6EE] shadow-xs'
                                : 'text-[#574C43] hover:text-[#1E1713]'
                            }`}
                          >
                            {zona}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="res-comentarios"
                      className="block text-xs font-semibold text-[#1E1713] mb-1.5"
                    >
                      Comentarios (opcional)
                    </label>
                    <input
                      id="res-comentarios"
                      type="text"
                      value={form.comentarios}
                      onChange={(e) => setForm({ ...form, comentarios: e.target.value })}
                      placeholder="Ej. Media ración de churros, mesa accesible, grupo..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8CEBC] rounded-lg text-[#1E1713] placeholder:text-[#968779] focus:outline-none focus:border-[#9E2A2B] focus:ring-1 focus:ring-[#9E2A2B]"
                    />
                  </div>

                  {error ? (
                    <p role="alert" className="text-xs font-semibold text-[#9E2A2B]">
                      {error}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#9E2A2B] hover:bg-[#822021] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A2B]"
                  >
                    <span>Solicitar reserva</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
