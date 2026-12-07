import { Activity, ShieldCheck } from "lucide-react";

import HospitalBuilding from "@/components/hospital/HospitalBuilding";
import { cn } from "@/lib/utils";

const bars = [38, 62, 48, 80, 58, 92, 70];

const glassCard =
  "absolute rounded-2xl border border-white/30 bg-clinic-accent/40 p-3 text-white shadow-xl backdrop-blur-md";
const floatingChip =
  "art-float absolute flex items-center gap-2 rounded-full border border-white/30 bg-white px-3.5 py-2 text-xs font-semibold text-clinic-accent shadow-lg";

// ponytail: decorative hero art; the card numbers are placeholders like the page's stats.
export default function HospitalScene({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative aspect-[6/5] w-full overflow-hidden rounded-3xl bg-gradient-to-br from-clinic-primary via-clinic-dark to-clinic-accent",
        className
      )}
    >
      <HospitalBuilding />

      <div className={cn(glassCard, "left-[4%] top-[5%] w-[36%] max-sm:w-[48%]")}>
        <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-white/85">
          <span className="flex items-center gap-1.5">
            <span className="art-twinkle h-2 w-2 rounded-full bg-clinic-secondary" />
            Live monitoring
          </span>
          <span>72 bpm</span>
        </div>
        <svg aria-hidden="true" className="mt-2 h-10 w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 200 40">
          <path
            className="art-draw"
            d="M0 22 H48 L58 22 L66 6 L76 36 L86 14 L94 22 H140 L150 22 L158 10 L168 32 L176 22 H200"
            pathLength="1"
            stroke="#FFD166"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.5"
          />
        </svg>
      </div>

      <div className={cn(glassCard, "right-[3%] top-[22%] w-[26%] max-sm:hidden")}>
        <p className="text-[11px] font-medium text-white/85">Surgeries performed</p>
        <p className="mt-0.5 text-xl font-bold">5,000+</p>
        <div className="mt-2 flex h-10 items-end gap-1">
          {bars.map((height, i) => (
            <span
              key={height}
              className="art-bar w-full rounded-sm bg-clinic-secondary"
              style={{ height: `${height}%`, animationDelay: `${-i * 0.35}s` }}
            />
          ))}
        </div>
      </div>

      <div className={cn(glassCard, "bottom-[5%] left-[4%] w-[34%] max-sm:hidden")}>
        <p className="text-[11px] font-medium text-white/85">Referral network</p>
        <svg aria-hidden="true" className="mt-1 h-9 w-full" fill="none" viewBox="0 0 200 36">
          <line className="art-march" stroke="#fff" strokeOpacity="0.8" strokeWidth="2" x1="24" x2="176" y1="18" y2="18" />
          <circle cx="20" cy="18" fill="#F4A300" r="6" />
          <circle cx="180" cy="18" fill="#F4A300" r="6" />
        </svg>
        <div className="flex justify-between text-[11px] font-semibold">
          <span>Pune</span>
          <span>Mumbai</span>
        </div>
      </div>

      <div className={cn(floatingChip, "bottom-[8%] right-[5%] [animation-delay:-3s]")}>
        <ShieldCheck aria-hidden="true" className="h-4 w-4 text-clinic-dark" />
        Cashless care
      </div>
      <div className={cn(floatingChip, "right-[6%] top-[3%] hidden [animation-delay:-1.5s] sm:flex")}>
        <Activity aria-hidden="true" className="h-4 w-4 text-clinic-dark" />
        Same-day discharge
      </div>
    </div>
  );
}
