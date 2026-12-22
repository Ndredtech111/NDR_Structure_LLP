import Image from "next/image";
import { MapPin } from "lucide-react";

const DAY = "/photos/home-living-roof-day.webp";
const NIGHT = "/photos/home-living-roof-night.webp";

/** One photo cut into four rounded tiles (x, y, w, h as fractions of the whole). */
const tiles = [
  { x: 0, y: 0, w: 0.58, h: 0.56 },
  { x: 0.58, y: 0, w: 0.42, h: 0.3 },
  { x: 0.58, y: 0.3, w: 0.42, h: 0.7 },
  { x: 0, y: 0.56, w: 0.58, h: 0.44 },
];

export default function EnquiryCollage({ location }: { location: string }) {
  return (
    <div className="relative h-full min-h-[22rem] w-full" aria-hidden>
      {tiles.map((t, i) => (
        <div key={i} className="absolute" style={{ left: `${t.x * 100}%`, top: `${t.y * 100}%`, width: `${t.w * 100}%`, height: `${t.h * 100}%` }}>
          <div className="enq-tile absolute inset-1 overflow-hidden rounded-[1.1rem]">
            {/* the full photo, sized to the whole collage and shifted so each tile shows its own part */}
            <div className="absolute" style={{ width: `${100 / t.w}%`, height: `${100 / t.h}%`, left: `${-(t.x / t.w) * 100}%`, top: `${-(t.y / t.h) * 100}%` }}>
              <Image src={DAY} alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="img-day object-cover" priority={i === 0} />
              <Image src={NIGHT} alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="img-night object-cover" />
            </div>
          </div>
        </div>
      ))}
      <div className="absolute right-3 top-[7%] z-10 flex max-w-[62%] md:max-w-[44%] items-center gap-2 rounded-full bg-white/90 py-2 pl-2 pr-4 !text-[#171818] shadow-lg backdrop-blur md:right-5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-[#171818]"><MapPin size={15} /></span>
        <span className="text-[0.72rem] leading-tight"><b className="block text-[0.8rem] !text-[#171818]">Site visits</b>{location}</span>
      </div>
    </div>
  );
}
