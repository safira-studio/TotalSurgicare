import React from "react";
import AppointmentForm from "@/components/AppointmentForm";
import {
  Calendar,
  Check,
  Info,
  Image as ImageIcon,
  CircleArrowDown,
} from "lucide-react";
import InfoIcon from "./InfoIcon";
import KeyFacts from "./KeyFacts";
import type { KeyFacts as Facts } from "@/components/data/keyFacts";

interface Heroprops {
  /** Page H1: procedure and city. */
  title: string;
  /** Confirmed stay and recovery facts. Replaces the intro and badges when present. */
  facts?: Facts;
  brief: string;
  alternateNames?: {
    language: string;
    name: string;
  }[];
  badges?: { title: string; description: string }[];
}

const defaultBadgeIcons = [Check, ImageIcon, Info, Calendar];

const defaultBadges = [
  { title: "Minimally Invasive", description: "Advanced techniques with minimal pain" },
  { title: "Modern Technology", description: "State-of-the-art equipment" },
  { title: "Expert Doctors", description: "Specialized in treatment" },
  { title: "Quick Recovery", description: "Return to normal activities fast" },
];

const Hero = ({ title, brief, alternateNames, badges, facts }: Heroprops) => {
  const heroBadges = badges && badges.length > 0 ? badges : defaultBadges;
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat max-lg:max-h-[100vh]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500673922987-e212871fec22?auto=format&fit=crop&q=80')",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 80%, transparent 100%)",
        }}
        aria-hidden="true"
      ></div> */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-clinic-primary via-clinic-primary/70 to-clinic-primary/40 z-0 max-lg:max-h-[100vh]"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, black 80%, transparent 100%)",
        }}
       />

      <div className="container mx-auto relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 lg:gap-10 py-8 lg:py-16 px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col justify-center w-full lg:w-3/5">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-onest text-white leading-tight mb-4 lg:mb-6 font-bold">
              {title}
            </h1>
            {facts ? (
              <KeyFacts facts={facts} />
            ) : (
              <>
                <p className="text-base lg:text-lg text-gray-200 mb-6 lg:mb-8">
                  {brief}
                </p>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mb-6">
                  {heroBadges.map((badge, index) => {
                    const BadgeIcon =
                      defaultBadgeIcons[index % defaultBadgeIcons.length];

                    return (
                      <InfoIcon
                        key={badge.title}
                        description={badge.description}
                        icon={<BadgeIcon className="h-5 w-5 lg:h-6 lg:w-6" />}
                        title={badge.title}
                      />
                    );
                  })}
                </div>
              </>
            )}

            {alternateNames && alternateNames.length > 0 && (
              <div className="mb-6">
                <h3 className="text-base lg:text-lg font-medium mb-2 text-white">
                  Also Known As:
                </h3>
                <div className="flex flex-wrap gap-2">
                  {alternateNames.map((item, index) => (
                    <span
                      key={index}
                      className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm text-white"
                    >
                      {item.name}{" "}
                      <span className="text-xs text-white/70">
                        ({item.language})
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="hidden lg:block">
              <CircleArrowDown className="h-8 w-8 text-white animate-bounce" />
              <span className="text-sm text-white/80">
                Scroll for more information
              </span>
            </div>
          </div>

          <div className="flex justify-center items-start lg:items-center w-full lg:w-2/5 mt-4 lg:mt-0">
            <AppointmentForm formClass={"space-y-2"} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
