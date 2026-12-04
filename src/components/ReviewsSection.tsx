import { useState } from 'react';
import { Star } from 'lucide-react';
import { CUSTOMER_REVIEWS, type CustomerReview } from '../data/reviews';

type FilterType = 'all' | 'desayuno' | 'tapas' | 'local-guides';

const FILTER_OPTIONS: { id: FilterType; label: string }[] = [
  { id: 'all', label: 'Todas (5)' },
  { id: 'desayuno', label: 'Desayunos' },
  { id: 'tapas', label: 'Tapas y terraza' },
  { id: 'local-guides', label: 'Local Guides' },
];

function ReviewCard({
  review,
  featured = false,
}: {
  review: CustomerReview;
  featured?: boolean;
}) {
  return (
    <article
      className={`bg-white border border-[#E5DAC8] rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-[0_12px_32px_-12px_rgba(22,16,13,0.1)] ${
        featured ? 'md:col-span-2' : ''
      }`}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 pb-4 border-b border-[#EFE7D8]">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#1E1713]">{review.author}</h3>
            <p className="text-xs text-[#6B5E52] mt-0.5 tabular-nums">{review.profile}</p>
          </div>

          {review.scores ? (
            <div className="flex items-center gap-2 text-xs font-medium text-[#1E1713] tabular-nums">
              <Star className="w-3.5 h-3.5 fill-[#D98A2B] text-[#D98A2B]" aria-hidden="true" />
              <span>
                Comida {review.scores.comida}/5{' '}
                <span aria-hidden="true" className="text-[#C9BCAA] mx-1">
                  ·
                </span>{' '}
                Servicio {review.scores.servicio}/5{' '}
                <span aria-hidden="true" className="text-[#C9BCAA] mx-1">
                  ·
                </span>{' '}
                Ambiente {review.scores.ambiente}/5
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#9E2A2B]">
              <Star className="w-3.5 h-3.5 fill-[#D98A2B] text-[#D98A2B]" aria-hidden="true" />
              <span>{review.category === 'desayuno' ? 'Desayuno habitual' : 'Terraza y tapas'}</span>
            </div>
          )}
        </div>

        <p className="text-sm font-semibold text-[#9E2A2B] leading-snug">{review.highlight}</p>

        <blockquote className="text-base text-[#2C231E] leading-relaxed">
          <span
            aria-hidden="true"
            className="font-display text-2xl leading-none text-[#D98A2B] mr-1 align-baseline"
          >
            “
          </span>
          {review.originalQuote}”
        </blockquote>
      </div>

      {(review.visitDetails || review.improvementNote) && (
        <div className="pt-4 border-t border-[#EFE7D8] space-y-2 text-xs text-[#6B5E52]">
          {review.visitDetails ? (
            <p className="tabular-nums">
              {review.visitDetails.map((detail, index) => (
                <span key={detail}>
                  {index > 0 ? (
                    <span aria-hidden="true" className="mx-1.5 text-[#C9BCAA]">
                      ·
                    </span>
                  ) : null}
                  {detail}
                </span>
              ))}
            </p>
          ) : null}

          {review.improvementNote ? (
            <p className="text-[#574C43]">
              <span className="font-semibold text-[#1E1713]">Punto de mejora comentado:</span>{' '}
              {review.improvementNote}
            </p>
          ) : null}
        </div>
      )}
    </article>
  );
}

export function ReviewsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filteredReviews = CUSTOMER_REVIEWS.filter((review) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'desayuno') return review.category === 'desayuno';
    if (activeFilter === 'tapas') return review.category === 'tapas';
    if (activeFilter === 'local-guides') return review.isLocalGuide;
    return true;
  });

  return (
    <section id="resenas" className="py-16 sm:py-24 bg-[#F3ECE0] border-t border-[#E5DAC8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#9E2A2B] tracking-wide mb-2 tabular-nums">
              4,0 / 5 en Google · +200 reseñas en Camas
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1713] tracking-tight [text-wrap:balance]">
              Con las propias palabras de quienes se sientan a nuestra mesa
            </h2>
            <p className="text-base text-[#574C43] mt-3 leading-relaxed">
              Las cinco opiniones reales completas, sin adornos, tal como las dejaron nuestros
              clientes después de desayunar o tapear en el local.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar reseñas por tipo de visita"
            className="grid grid-cols-2 sm:inline-flex w-full sm:w-auto items-center gap-1 p-1 bg-[#E7DEC9] rounded-lg border border-[#D9CEB6] self-start"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActiveFilter(option.id)}
                  aria-pressed={isActive}
                  className={`px-3 py-2.5 sm:py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A2B] ${
                    isActive
                      ? 'bg-[#16100D] text-[#FAF6EE] shadow-xs'
                      : 'text-[#574C43] hover:text-[#1E1713]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredReviews.map((review, index) => (
            <ReviewCard
              key={review.id}
              review={review}
              featured={activeFilter === 'all' && index === 2}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
