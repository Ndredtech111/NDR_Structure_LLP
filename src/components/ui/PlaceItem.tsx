import { Briefcase, Building2, GraduationCap, HeartPulse, MapPin, Plane, Route, ShoppingBag, TrainFront, Landmark, Trees, Car, type LucideIcon } from "lucide-react";

const rules: [RegExp, LucideIcon][] = [
  [/metro|railway|station|train/i, TrainFront],
  [/airport/i, Plane],
  [/school|college|universit|institute|education/i, GraduationCap],
  [/hospital|health|clinic|medical/i, HeartPulse],
  [/employ|tech|park|infosys|office|it hub|work/i, Briefcase],
  [/mall|mart|shop|market|retail|hypermarket/i, ShoppingBag],
  [/bank|atm/i, Landmark],
  [/garden|lake|green/i, Trees],
  [/road|highway|nh-|expressway|flyover|nice|orr|junction/i, Car],
  [/tower|building/i, Building2],
];

export default function PlaceItem({ label, kind }: { label: string; kind: "location" | "route" }) {
  const Icon = rules.find(([r]) => r.test(label))?.[1] ?? (kind === "route" ? Route : MapPin);
  return (
    <li className="group flex cursor-default items-start gap-3 text-muted transition-all duration-300 ease-out hover:translate-x-1.5 hover:text-ink">
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink/15 text-gold transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:border-gold group-hover:bg-gold group-hover:text-[#171818]">
        <Icon size={16} strokeWidth={1.5} />
      </span>
      <span className="pt-1">{label}</span>
    </li>
  );
}
