import { Baby, Bus, Dumbbell, Footprints, Gamepad2, Droplets, Flower2, Landmark, Layers, PartyPopper, ShieldCheck, Sparkles, Trees, Users, Waves, Zap, Trophy, Wind, Sun, Home, type LucideIcon } from "lucide-react";

const rules: [RegExp, LucideIcon][] = [
  [/swim|pool/i, Waves],
  [/club/i, Landmark],
  [/gym|fitness/i, Dumbbell],
  [/kid|play|child/i, Baby],
  [/walk|jog|track/i, Footprints],
  [/chess|carrom|table tennis|indoor game/i, Gamepad2],
  [/sport|court|cricket|tennis/i, Trophy],
  [/rain|water|sump|borewell/i, Droplets],
  [/landscap|green|garden|park|lawn|tree/i, Trees],
  [/secur|cctv|gate/i, ShieldCheck],
  [/power|backup|generator|solar/i, Zap],
  [/bus|parking|transport/i, Bus],
  [/hall|party|event|multipurpose/i, PartyPopper],
  [/vastu|ventilat|light|natural/i, Sun],
  [/mivan|construction|rcc/i, Layers],
  [/outdoor|open space/i, Flower2],
  [/senior|lounge|social|community/i, Users],
  [/wind|air/i, Wind],
  [/home|villa|apartment/i, Home],
];
export default function AmenityItem({ label }: { label: string }) {
  const Icon = rules.find(([r]) => r.test(label))?.[1] ?? Sparkles;
  return (
    <li className="group flex cursor-default items-center gap-3 border-b border-white/10 pb-4 transition-[border-color,transform] duration-300 ease-out hover:translate-x-1.5 hover:border-gold/60">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 text-gold transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:border-gold group-hover:bg-gold group-hover:text-[#171818]">
        <Icon size={17} strokeWidth={1.5} />
      </span>
      <span className="transition-colors duration-300 group-hover:text-gold">{label}</span>
    </li>
  );
}
