import { Check, MessageCircle, Phone } from "lucide-react";

import {
  EMI_LINE,
  PRICE_NOTE,
  priceLine,
  type KeyFacts as Facts,
} from "@/components/data/keyFacts";
import { siteConfig } from "@/config/site";

const KeyFacts = ({ facts }: { facts: Facts }) => {
  const points = [
    ...(facts.stay ? [facts.stay] : []),
    "Cashless mediclaim: price as per your policy & hospital eligibility",
    EMI_LINE,
    "Free call with a doctor · callback within 2 hours · until 8 pm",
    "Pick & drop available",
  ];

  return (
    <div className="mb-6 rounded-2xl bg-white p-5 shadow-lg">
      <p className="text-lg lg:text-2xl font-bold text-clinic-accent">
        {priceLine(facts)}
      </p>
      {facts.price && (
        <p className="mt-1 text-xs text-gray-600">{PRICE_NOTE}</p>
      )}
      <ul className="mt-3 space-y-2">
        {points.map((point) => (
          <li key={point} className="flex gap-2 text-sm text-gray-700">
            <Check
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0 text-clinic-dark"
            />
            {point}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-3">
        <a
          className="inline-flex items-center gap-2 rounded-full bg-clinic-dark px-5 py-2.5 text-sm font-semibold text-white hover:bg-clinic-accent"
          href={`tel:${siteConfig.contact.phone.primary}`}
        >
          <Phone aria-hidden="true" className="h-4 w-4" />
          Talk to a doctor
        </a>
        <a
          className="inline-flex items-center gap-2 rounded-full border-2 border-clinic-dark px-5 py-2 text-sm font-semibold text-clinic-dark hover:bg-clinic-dark hover:text-white"
          href={siteConfig.contact.whatsappUrl}
          rel="noopener noreferrer"
          target="_blank"
        >
          <MessageCircle aria-hidden="true" className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </div>
  );
};

export default KeyFacts;
