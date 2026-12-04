import { useState } from 'react';
import { Search, X, UtensilsCrossed } from 'lucide-react';
import { MENU_CATEGORIES, type MenuCategoryId } from '../data/reviews';
import { ImageWithFallback } from './ImageWithFallback';

type MenuFilter = 'todos' | MenuCategoryId;

const MENU_FILTER_TABS: { id: MenuFilter; label: string }[] = [
  { id: 'todos', label: 'Toda la carta' },
  { id: 'desayunos', label: 'Desayunos' },
  { id: 'tapas', label: 'Tapas y Raciones' },
  { id: 'bebidas_postres', label: 'Postres y Bebidas' },
];

const DISH_HIGHLIGHTS: {
  id: string;
  category: MenuFilter;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}[] = [
  {
    id: 'churros',
    category: 'desayunos',
    title: 'Churros y chocolate denso',
    subtitle: 'Media ración recién hecha · 1–10 € desayuno completo',
    image: '/src/assets/images/hero_churros_bar_1796314761149.jpg',
    alt: 'Churros dorados y chocolate caliente denso en Bar el Triángulo',
  },
  {
    id: 'tostadas',
    category: 'desayunos',
    title: 'Tostadas y café desde las 6:00',
    subtitle: 'Aceite de oliva, tomate y café de barra al instante',
    image: '/src/assets/images/tostada_cafe_desayuno_1796317742818.jpg',
    alt: 'Tostada con tomate y aceite de oliva virgen extra junto a un café con leche',
  },
  {
    id: 'carnes',
    category: 'tapas',
    title: 'Carnes, montaditos y tapas',
    subtitle: 'Buena cantidad, recetas tradicionales y sabor casero',
    image: '/src/assets/images/montaditos_plancha_tapa_1796317741219.jpg',
    alt: 'Montaditos calientes y carnes a la plancha servidos en plato cerámico',
  },
];

export function DigitalMenuSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<MenuFilter>('todos');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCategories = MENU_CATEGORIES.filter((category) =>
    activeCategory === 'todos' ? true : category.id === activeCategory,
  )
    .map((category) => {
      const items = category.items.filter((item) => {
        if (!normalizedQuery) return true;
        const searchable = [item.nombre, item.descripcion, ...item.etiquetas]
          .join(' ')
          .toLowerCase();
        return searchable.includes(normalizedQuery);
      });
      return { ...category, items };
    })
    .filter((category) => category.items.length > 0);

  return (
    <section id="carta" className="py-16 sm:py-24 bg-[#FAF6EE]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#9E2A2B] tracking-wide mb-2">
              De la barra y cocina · Desde las 6:00 AM
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#1E1713] tracking-tight leading-[1.12] [text-wrap:balance]">
              La carta del día: del primer café al último montadito
            </h2>
          </div>

          {/* Search box */}
          <div className="w-full lg:w-80 shrink-0">
            <label htmlFor="menu-search" className="sr-only">
              Buscar plato o ingrediente en la carta
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#736459] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar churros, montaditos, café..."
                className="w-full pl-10 pr-9 py-2.5 text-sm bg-white border border-[#DED4C4] rounded-lg text-[#1E1713] placeholder:text-[#8E7F72] shadow-xs focus:outline-none focus:border-[#9E2A2B] focus:ring-1 focus:ring-[#9E2A2B]"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Borrar búsqueda"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#736459] hover:text-[#1E1713] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : null}
            </div>
          </div>
        </div>

        {/* 3 Appetizing Dish Photo Cards (click to filter category) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {DISH_HIGHLIGHTS.map((dish) => {
            const isSelected = activeCategory === dish.category;
            return (
              <button
                key={dish.id}
                type="button"
                onClick={() => setActiveCategory(dish.category)}
                className={`group text-left rounded-xl overflow-hidden bg-white shadow-[0_12px_30px_-10px_rgba(22,16,13,0.16)] border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A2B] ${
                  isSelected
                    ? 'border-[#9E2A2B] ring-1 ring-[#9E2A2B]'
                    : 'border-[#E6DEC8] hover:-translate-y-0.5'
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={dish.image}
                    alt={dish.alt}
                    fallbackTitle={dish.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#16100D]/80 via-[#16100D]/15 to-transparent"
                  />
                  <div className="absolute bottom-0 inset-x-0 p-4 text-white">
                    <h3 className="font-display text-lg font-semibold leading-snug">
                      {dish.title}
                    </h3>
                    <p className="text-xs text-[#E8DFD1] mt-0.5">{dish.subtitle}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Category filter tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div
            role="group"
            aria-label="Filtrar carta por momento del día"
            className="grid grid-cols-2 sm:inline-flex w-full sm:w-auto items-center gap-1 p-1 bg-[#EFE7D8] rounded-lg border border-[#E0D6C3]"
          >
            {MENU_FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  aria-pressed={isActive}
                  className={`px-3 py-2.5 sm:py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A2B] ${
                    isActive
                      ? 'bg-[#16100D] text-[#FAF6EE] shadow-xs'
                      : 'text-[#574C43] hover:text-[#1E1713]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[#6B5E52] tabular-nums">
            Precios honestos · Consumo en barra, salón y terraza
          </p>
        </div>

        {/* Authentic Printed Restaurant Menu Board */}
        {filteredCategories.length === 0 ? (
          <div className="bg-white border border-[#E5DAC8] rounded-xl p-8 sm:p-10 text-center space-y-3 shadow-[0_16px_40px_-15px_rgba(22,16,13,0.1)]">
            <UtensilsCrossed className="w-6 h-6 text-[#9E2A2B] mx-auto" aria-hidden="true" />
            <p className="font-display text-xl font-semibold text-[#1E1713]">
              No hay platos que coincidan con “{searchQuery}”
            </p>
            <p className="text-sm text-[#574C43]">
              Prueba buscando churros, tostadas, tapas, carnes o café.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('todos');
              }}
              className="px-4 py-2 text-sm font-semibold text-white bg-[#9E2A2B] hover:bg-[#822021] rounded-lg transition-colors cursor-pointer"
            >
              Ver toda la carta
            </button>
          </div>
        ) : (
          <div className="bg-white border border-[#E2D6C1] rounded-xl p-5 sm:p-10 shadow-[0_20px_50px_-15px_rgba(22,16,13,0.12)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-7 border-b-2 border-[#1E1713]">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#1E1713] tracking-tight">
                  Bar el Triángulo · La Carta
                </h3>
                <p className="text-xs text-[#6B5E52] mt-0.5">
                  Cocina de barrio, desayunos tempranos y tapeo andaluz en Camas
                </p>
              </div>
              <a
                href="#reservas"
                className="text-xs font-semibold text-[#9E2A2B] hover:underline underline-offset-4 whitespace-nowrap self-start sm:self-auto"
              >
                Reservar mesa para probarla →
              </a>
            </div>

            <div className="space-y-10">
              {filteredCategories.map((category) => (
                <div key={category.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 mb-5 border-b border-[#E5DAC8]">
                    <h4 className="font-display text-xl sm:text-2xl font-semibold text-[#9E2A2B]">
                      {category.nombre}
                    </h4>
                    <span className="text-xs font-medium text-[#6B5E52] tabular-nums">
                      {category.horarioReferencia}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-5">
                    {category.items.map((item) => (
                      <div
                        key={item.id}
                        className="min-w-0 p-3.5 rounded-lg border border-[#F2EADF] sm:border-transparent hover:border-[#E5DAC8] hover:bg-[#FAF6EE] transition-colors duration-150"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4 min-w-0">
                          <h5 className="font-display text-lg font-semibold text-[#1E1713] leading-snug min-w-0">
                            {item.nombre}
                          </h5>
                          <span className="text-xs sm:text-sm font-semibold text-[#9E2A2B] sm:text-[#1E1713] tabular-nums sm:text-right shrink-0">
                            {item.precioOrientativo}
                          </span>
                        </div>

                        <p className="text-sm text-[#574C43] mt-1.5 leading-relaxed">
                          {item.descripcion}
                        </p>

                        <p className="text-xs text-[#7A6C5F] mt-2">
                          {item.destacado ? (
                            <span className="font-semibold text-[#9E2A2B]">
                              Favorito de la casa
                              <span aria-hidden="true" className="mx-1.5 text-[#C9BCAA]">
                                ·
                              </span>
                            </span>
                          ) : null}
                          {item.etiquetas.map((tag, idx) => (
                            <span key={tag}>
                              {idx > 0 ? (
                                <span aria-hidden="true" className="mx-1.5 text-[#C9BCAA]">
                                  ·
                                </span>
                              ) : null}
                              {tag}
                            </span>
                          ))}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
