import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { ASSETS, VEHICLES, formatMoney } from "../data/catalog";
import { QUIET_LUXURY_COPY } from "../data/quietLuxuryCopy";
import type { LangCode, Translation, Vehicle, VehicleCategory } from "../types";
import { ResilientImage } from "./ResilientImage";

interface LuxuryCarsShowcaseProps {
  lang: LangCode;
  t: Translation;
  onInquireVehicle: (vehicle: Vehicle) => void;
}

const FILTER_ORDER: VehicleCategory[] = ["all", "suv", "supercar", "chauffeur"];

export function LuxuryCarsShowcase({ lang, t, onInquireVehicle }: LuxuryCarsShowcaseProps) {
  const [filter, setFilter] = useState<VehicleCategory>("all");
  const cars = t.cars;
  const showroom = QUIET_LUXURY_COPY[lang].showroom;

  const visibleVehicles =
    filter === "all"
      ? VEHICLES
      : VEHICLES.filter((v) => v.category === filter || v.secondaryCategory === filter);

  return (
    <section
      id="cars"
      className="w-full border-t border-[#D4AF37]/20 bg-[#050506] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:pl-24 lg:pr-8 xl:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-sm font-medium text-[#D4AF37]">{cars.kicker}</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.15] text-[#F5F2EB] text-balance">
              {cars.title}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#B9B2A3]">{cars.subtitle}</p>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Vehicle category filter"
            className="inline-flex max-w-full flex-wrap items-center gap-1 border border-[#D4AF37]/30 bg-[#09090B] p-1 self-start lg:self-auto"
          >
            {FILTER_ORDER.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(category)}
                  className={`h-9 px-2.5 sm:px-3.5 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "bg-[#D4AF37] text-[#050506] font-semibold"
                      : "text-[#B9B2A3] hover:text-[#F5F2EB]"
                  }`}
                >
                  {cars.filters[category]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Uploaded clean dark-marble showroom centerpiece frame */}
        <figure className="mt-9 border border-[#D4AF37]/35 bg-[#09090B] p-2">
          <div className="aspect-[16/8] sm:aspect-[21/9] w-full overflow-hidden bg-[#050506]">
            <ResilientImage
              src={ASSETS.showroomClean}
              alt={showroom.imageAlt}
              fallbackLabel="MITROX Global VIP Showroom"
              className="h-full w-full scale-[1.09] object-cover object-center"
            />
          </div>
          <figcaption className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3 py-3 text-xs text-[#B9B2A3]">
            <span className="text-[#D4AF37]">{showroom.caption}</span>
            <span className="text-[#938B7C]">Ferrari · Rolls-Royce · Lamborghini · AMG</span>
          </figcaption>
        </figure>

        {/* Transparent zero-inventory referral model notice */}
        <p className="mt-5 text-xs sm:text-sm leading-relaxed text-[#938B7C] max-w-4xl">
          {cars.modelNotice}
        </p>

        {/* 2x2 luxury vehicle showcase */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {visibleVehicles.map((vehicle) => {
            const spec = cars.specsByVehicle[vehicle.id];
            return (
              <article
                key={vehicle.id}
                className="group flex flex-col justify-between overflow-hidden border border-[#D4AF37]/25 bg-[#09090B] transition-colors duration-150 hover:border-[#D4AF37]/60"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#050506]">
                    <ResilientImage
                      src={vehicle.image}
                      alt={`${vehicle.name} in Dubai — VIP partner concierge referral`}
                      fallbackLabel={vehicle.name}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-5 sm:p-6 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#938B7C]">
                      <span className="font-mono text-[#D4AF37]">{vehicle.power}</span>
                      <span aria-hidden="true">·</span>
                      <span>{spec?.mode}</span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-[26px] font-medium leading-tight text-[#F5F2EB]">
                      {vehicle.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#B9B2A3]">{spec?.note}</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/[0.08] px-5 py-4 sm:px-6">
                  <div>
                    <p className="text-[11px] text-[#938B7C]">{cars.fromLabel}</p>
                    <p className="font-mono text-sm sm:text-base font-medium tabular-nums text-[#F5F2EB]">
                      {formatMoney(vehicle.dailyAed, "AED", lang)}{" "}
                      <span className="text-[#938B7C]">·</span>{" "}
                      <span className="text-[#E6C761]">
                        {formatMoney(vehicle.dailyEur, "EUR", lang)}
                      </span>{" "}
                      <span className="font-sans text-xs font-normal text-[#938B7C]">
                        / {cars.perDay}
                      </span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onInquireVehicle(vehicle)}
                    className="inline-flex min-h-[44px] max-w-full items-center justify-center gap-2 border border-[#D4AF37] bg-transparent px-3.5 sm:px-5 py-2 text-xs font-semibold tracking-wide text-[#E6C761] text-center transition-colors duration-150 hover:bg-[#D4AF37] hover:text-[#050506] sm:whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span className="min-w-0 break-words">{cars.cta}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
