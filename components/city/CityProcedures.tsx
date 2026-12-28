import Link from "next/link";

import { cities, cityTreatmentPath } from "@/components/data/cities";
import {
  EMI_LINE,
  keyFacts,
  NO_PRICE_LINE,
} from "@/components/data/keyFacts";

import type { CityConfig } from "./types";

const CityProcedures = ({ city }: { city: CityConfig }) => (
  <section aria-labelledby="city-procedures-heading" className="w-full py-12 px-4">
    <div className="container mx-auto max-w-4xl">
      <h2
        className="text-3xl font-onest text-center mb-3"
        id="city-procedures-heading"
      >
        Procedures in {city.name}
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
              className="p-4"
            >
              <Link
                className="font-semibold text-clinic-dark hover:underline"
                href={cityTreatmentPath(slug, city.key)}
              >
                {facts.name}
              </Link>
              {facts.stay && (
                <p className="text-sm text-gray-600">{facts.stay}</p>
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-center text-sm font-semibold text-clinic-accent">
        {NO_PRICE_LINE}.
      </p>
    </div>
  </section>
);

export default CityProcedures;
