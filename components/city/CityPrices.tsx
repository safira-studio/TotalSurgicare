import Link from "next/link";

import { cities, cityTreatmentPath } from "@/components/data/cities";
import {
  EMI_LINE,
  keyFacts,
  PRICE_NOTE,
  priceLine,
} from "@/components/data/keyFacts";

import type { CityConfig } from "./types";

const CityPrices = ({ city }: { city: CityConfig }) => (
  <section aria-labelledby="city-prices-heading" className="w-full py-12 px-4">
    <div className="container mx-auto max-w-4xl">
      <h2
        className="text-3xl font-onest text-center mb-3"
        id="city-prices-heading"
      >
        Procedures and prices in {city.name}
      </h2>
      <p className="text-center text-sm text-gray-600 mb-8">
        Cashless mediclaim · {EMI_LINE} · Pick &amp; drop available
      </p>
      <ul className="divide-y divide-gray-200 rounded-2xl border border-gray-200">
        {cities[city.key].treatments.map((slug) => {
          const facts = keyFacts[slug];

          return (
            <li
              key={slug}
              className="flex flex-col gap-1 p-4 sm:flex-row sm:justify-between sm:gap-6"
            >
              <div>
                <Link
                  className="font-semibold text-clinic-dark hover:underline"
                  href={cityTreatmentPath(slug, city.key)}
                >
                  {facts.name}
                </Link>
                {facts.stay && (
                  <p className="text-sm text-gray-600">{facts.stay}</p>
                )}
              </div>
              <p className="text-sm font-semibold text-clinic-accent sm:max-w-[16rem] sm:text-right">
                {priceLine(facts)}
              </p>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-xs text-gray-500">{PRICE_NOTE}</p>
    </div>
  </section>
);

export default CityPrices;
