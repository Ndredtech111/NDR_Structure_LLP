import Image from "next/image";

/** Unsplash photo ids (see data/photos.ts) are stored locally in /public/photos as <id>-day.jpg and <id>-night.jpg. */
const day = (id: string) => (id.startsWith("/") ? id : `/photos/${id}-day.jpg`);
const nightOf = (id: string, night?: string) => night ?? (id.startsWith("/") ? undefined : `/photos/${id}-night.jpg`);

/**
 * Fills its (relatively positioned) parent with a photo.
 * A night version (explicit `night`, or the automatic -night file for stock photos) cross-fades in dark mode.
 */
export default function Picture({ id, night, alt, sizes = "(min-width:1024px) 40vw, 100vw", className = "", priority = false }: { id: string; night?: string; alt: string; sizes?: string; className?: string; priority?: boolean; width?: number }) {
  const n = nightOf(id, night);
  if (!n) return <Image src={day(id)} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${className}`} />;
  return (
    <>
      <Image src={day(id)} alt={alt} fill sizes={sizes} priority={priority} className={`img-day object-cover ${className}`} />
      <Image src={n} alt="" aria-hidden="true" fill sizes={sizes} className={`img-night object-cover ${className}`} />
    </>
  );
}
