import { ArrowRight, ExternalLink, MapPin, Star } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ImageWithFallback } from './components/ImageWithFallback';
import { DigitalMenuSection } from './components/DigitalMenuSection';
import { ReviewsSection } from './components/ReviewsSection';
import { VisitFormSection } from './components/VisitFormSection';
import { BUSINESS_INFO } from './data/reviews';

const HERO_TAPAS_BACKDROP = '/src/assets/images/tapas_variadas_mesa_1796314760300.jpg';
const CHURROS_IMAGE = '/src/assets/images/hero_churros_bar_1796314761149.jpg';
const TERRAZA_NOCHE_IMAGE = '/src/assets/images/terraza_ambiente_noche_1796317740746.jpg';
const BARRA_CAFE_IMAGE = '/src/assets/images/barra_cafe_servicio_1796314763228.jpg';

export default function App() {
  return (
    <div id="inicio" className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#1E1713]">
      <Navbar />

      <main className="flex-1">
        {/* Full-bleed Atmospheric Restaurant Hero */}
        <section className="relative bg-[#140E0C] text-[#FAF6EE] overflow-hidden">
          {/* Background food & lively bar photography */}
          <ImageWithFallback
            src={HERO_TAPAS_BACKDROP}
            alt="Mesa de tapas tradicionales andaluzas con croquetas, tortilla y barra al fondo en Bar el Triángulo"
            fallbackTitle="Bar el Triángulo · Camas"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#120C0A]/95 via-[#120C0A]/80 to-[#120C0A]/55"
          />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Warm editorial headline & single dominant CTA */}
              <div className="lg:col-span-7 space-y-6">
                <p className="text-xs sm:text-sm font-medium text-[#F5C56B] tracking-wide tabular-nums">
                  Camas · Sevilla · {BUSINESS_INFO.direccion} · Abierto desde las 6:00 AM
                </p>

                <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.75rem)] font-semibold leading-[1.06] tracking-tight text-[#FAF6EE] [text-wrap:balance]">
                  Tu punto de encuentro en Camas para desayunar temprano y{' '}
                  <span className="italic font-normal text-[#F5C56B]">tapear sin prisas</span>
                </h1>

                <p className="text-base sm:text-lg text-[#E5DDD0] leading-relaxed max-w-xl">
                  Desde los primeros churros con chocolate denso de la mañana hasta las tapas y
                  raciones en nuestra terraza. Trato cercano, precios honestos y aparcamiento
                  gratuito justo delante.
                </p>

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <a
                    href="#reservas"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#9E2A2B] hover:bg-[#822021] rounded-lg transition-colors duration-150 shadow-lg whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C56B]"
                  >
                    <span>Reservar mesa</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#carta"
                    className="text-sm font-semibold text-[#FAF6EE] hover:text-[#F5C56B] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
                  >
                    Ver la carta
                  </a>

                  <a
                    href="#ubicacion"
                    className="text-sm font-semibold text-[#D9CFC1] hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
                  >
                    Cómo llegar
                  </a>
                </div>

                {/* Live customer proof line */}
                <div className="pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#E5DDD0] tabular-nums">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#F5C56B]">
                    <Star className="w-4 h-4 fill-[#F5C56B] text-[#F5C56B]" aria-hidden="true" />
                    4,0 ★ en Google (+200 opiniones)
                  </span>
                  <span aria-hidden="true" className="text-white/30">
                    ·
                  </span>
                  <span>{BUSINESS_INFO.horariosResumen}</span>
                </div>
              </div>

              {/* Right Column: Dual Tactile Culinary Photo Spotlights */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
                <a
                  href="#carta"
                  className="group relative block rounded-xl overflow-hidden border border-white/15 bg-[#1D1512] shadow-2xl"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <ImageWithFallback
                      src={CHURROS_IMAGE}
                      alt="Churros recién hechos y chocolate denso poco dulce en Bar el Triángulo"
                      fallbackTitle="Desayunos desde las 6:00"
                      className="w-full h-full object-cover object-[42%_60%] transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#120C0A]/90 via-[#120C0A]/25 to-transparent"
                  />
                  <div className="absolute bottom-0 inset-x-0 p-4">
                    <p className="text-xs text-[#F5C56B] font-medium tabular-nums">
                      Mañanas · 1–10 € · Sin espera
                    </p>
                    <p className="font-display text-lg font-semibold text-white mt-0.5 leading-snug">
                      “Qué buenos estaban los churros y el chocolate denso”
                    </p>
                  </div>
                </a>

                <a
                  href="#ubicacion"
                  className="group relative block rounded-xl overflow-hidden border border-white/15 bg-[#1D1512] shadow-2xl"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <ImageWithFallback
                      src={TERRAZA_NOCHE_IMAGE}
                      alt="Terraza al aire libre con mesas de madera, cerveza fría y tapas en buena compañía"
                      fallbackTitle="Terraza al aire libre"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#120C0A]/90 via-[#120C0A]/25 to-transparent"
                  />
                  <div className="absolute bottom-0 inset-x-0 p-4">
                    <p className="text-xs text-[#F5C56B] font-medium">
                      Terraza al aire libre · Parking gratuito delante
                    </p>
                    <p className="font-display text-lg font-semibold text-white mt-0.5 leading-snug">
                      “Un bar con terraza, variedad de tapas y atención excepcional”
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Timber Summary Bar at bottom of Hero */}
          <div className="relative bg-[#1F1612]/95 border-t border-white/10">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#F5C56B] tabular-nums">
                  Desde las 06:00
                </p>
                <p className="text-xs sm:text-sm text-[#E2D8C8] mt-1">
                  Desayunos rápidos sin espera de lunes a sábado
                </p>
              </div>
              <div>
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#F5C56B] tabular-nums">
                  1–10 €
                </p>
                <p className="text-xs sm:text-sm text-[#E2D8C8] mt-1">
                  Churros, chocolate denso, tostadas y café de barra
                </p>
              </div>
              <div>
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#F5C56B]">
                  Terraza y salón
                </p>
                <p className="text-xs sm:text-sm text-[#E2D8C8] mt-1">
                  Tapas variadas con buena cantidad y cariño en cada plato
                </p>
              </div>
              <div>
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#F5C56B]">
                  Parking gratuito
                </p>
                <p className="text-xs sm:text-sm text-[#E2D8C8] mt-1">
                  Amplio aparcamiento al aire libre justo delante
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Interactive Menu Sheet + Food Photos */}
        <DigitalMenuSection />

        {/* Section 3: Lively Bar, Terrace & Camas Arrival Experience */}
        <section id="ubicacion" className="py-16 sm:py-24 bg-[#16100D] text-[#FAF6EE]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#E5A93C] tracking-wide mb-2">
                  Ambiente del local · {BUSINESS_INFO.direccion}, Camas
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF6EE] tracking-tight [text-wrap:balance]">
                  Un bar de los de siempre, acogedor en barra y vivo en la terraza
                </h2>
              </div>
              <p className="text-sm text-[#D9CFC1] max-w-md leading-relaxed">
                Informal, tranquilo y familiar. Para desayunar solo antes de trabajar, tapear a
                gusto al mediodía o cenar en grupo por la noche.
              </p>
            </div>

            {/* 3 Living Restaurant Atmosphere Photographs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <figure className="group relative rounded-xl overflow-hidden border border-white/10 bg-[#221814]">
                <div className="aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={BARRA_CAFE_IMAGE}
                    alt="Barra tradicional de Bar el Triángulo con cafetera y azulejos sevillanos"
                    fallbackTitle="La barra desde las 6:00"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#120C0A]/90 via-transparent to-transparent"
                />
                <figcaption className="absolute bottom-0 inset-x-0 p-5">
                  <p className="text-xs font-semibold text-[#F5C56B]">01. La barra de mañana</p>
                  <p className="text-sm text-[#FAF6EE] mt-1 leading-snug">
                    “Siempre que desayuno fuera lo hago aquí por el trato, la rapidez y el producto.” — Maria Moreno
                  </p>
                </figcaption>
              </figure>

              <figure className="group relative rounded-xl overflow-hidden border border-white/10 bg-[#221814]">
                <div className="aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={TERRAZA_NOCHE_IMAGE}
                    alt="Terraza al aire libre con mesas llenas y buen ambiente al atardecer"
                    fallbackTitle="Terraza al aire libre"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#120C0A]/90 via-transparent to-transparent"
                />
                <figcaption className="absolute bottom-0 inset-x-0 p-5">
                  <p className="text-xs font-semibold text-[#F5C56B]">02. La terraza al aire libre</p>
                  <p className="text-sm text-[#FAF6EE] mt-1 leading-snug">
                    “Un bar con terraza con buena relación calidad precio y variedad de tapas.” — Migue
                  </p>
                </figcaption>
              </figure>

              <figure className="group relative rounded-xl overflow-hidden border border-white/10 bg-[#221814]">
                <div className="aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={HERO_TAPAS_BACKDROP}
                    alt="Mesa servida con tapas variadas, croquetas y tortilla española"
                    fallbackTitle="Tapeo tradicional"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#120C0A]/90 via-transparent to-transparent"
                />
                <figcaption className="absolute bottom-0 inset-x-0 p-5">
                  <p className="text-xs font-semibold text-[#F5C56B]">03. Cocina con cariño</p>
                  <p className="text-sm text-[#FAF6EE] mt-1 leading-snug">
                    “La comida estaba espectacular, con muchísimo sabor y cariño en cada plato.” — Aracely
                  </p>
                </figcaption>
              </figure>
            </div>

            {/* Practical Camas Arrival & Parking Bar */}
            <div className="bg-[#221814] border border-white/10 rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#F5C56B]">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {BUSINESS_INFO.direccion}, {BUSINESS_INFO.codigoPostal} {BUSINESS_INFO.localidad}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#FAF6EE]">
                  Aparcas en la puerta y te sientas sin dar vueltas
                </h3>
                <p className="text-sm text-[#D9CFC1] leading-relaxed">
                  {BUSINESS_INFO.aparcamiento} Contamos con entrada, aseos y asientos accesibles
                  tanto en el salón interior como en la terraza.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#9E2A2B] hover:bg-[#822021] rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Cómo llegar en Google Maps</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Verbatim 5 Customer Reviews */}
        <ReviewsSection />

        {/* Section 5: Hours & Reservation Form */}
        <VisitFormSection />
      </main>

      {/* Quiet Warm Timber Footer */}
      <footer className="bg-[#120C0A] text-[#D9CFC1] border-t border-white/10 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <a
              href="#inicio"
              className="font-display text-lg font-bold tracking-tight text-[#FAF6EE]"
            >
              BARELTRIANGULO
            </a>
            <p className="text-xs text-[#9E9082] mt-1 tabular-nums">
              {BUSINESS_INFO.nombre} · {BUSINESS_INFO.direccion}, {BUSINESS_INFO.codigoPostal}{' '}
              {BUSINESS_INFO.localidad} · {BUSINESS_INFO.horariosResumen}
            </p>
          </div>

          <nav
            aria-label="Enlaces del pie de página"
            className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#D9CFC1]"
          >
            <a href="#carta" className="hover:text-[#F5C56B] transition-colors whitespace-nowrap">
              La Carta
            </a>
            <a
              href="#ubicacion"
              className="hover:text-[#F5C56B] transition-colors whitespace-nowrap"
            >
              El Bar y Terraza
            </a>
            <a
              href="#resenas"
              className="hover:text-[#F5C56B] transition-colors whitespace-nowrap"
            >
              Las 5 reseñas
            </a>
            <a
              href="#reservas"
              className="hover:text-[#F5C56B] transition-colors whitespace-nowrap"
            >
              Reservar mesa
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
