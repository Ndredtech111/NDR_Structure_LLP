"use client";
import ThemeToggle from "./ThemeToggle";
import { asset } from "@/lib/asset";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, Phone } from "lucide-react";
import { nav, company } from "@/data/company";

type Item = (typeof nav.main)[number];

/** Small thin-line nav icons; on hover the strokes redraw and a part "opens" (door, flap, latch, book, pin). */
const NAV_ICONS: Record<string, { d: string; cls?: string }[]> = {
  Home: [{ d: "M3 11 L12 3 L21 11" }, { d: "M5 10 V21 H19 V10" }, { d: "M10 21 V14 H14 V21", cls: "ni-door" }],
  About: [{ d: "M12 3 A9 9 0 1 1 11.99 3" }, { d: "M12 11 V17" }, { d: "M12 7.4 V7.5" }],
  Projects: [{ d: "M5 21 V4 H15 V21" }, { d: "M15 10 H19 V21" }, { d: "M3 21 H21" }, { d: "M8 8 H12 M8 12 H12 M8 16 H12", cls: "ni-win" }],
  Services: [{ d: "M3 8 H21 V20 H3 Z" }, { d: "M9 8 V5 H15 V8" }, { d: "M3 13 H21" }, { d: "M11 13 V15.5 H13 V13", cls: "ni-latch" }],
  Locations: [{ d: "M12 21 C12 21 5 14.5 5 9.5 A7 7 0 0 1 19 9.5 C19 14.5 12 21 12 21 Z", cls: "ni-pin" }, { d: "M12 7 A2.5 2.5 0 1 1 11.99 7", cls: "ni-pin" }],
  Insights: [{ d: "M12 6 C9 4 5 4 3 5 V19 C5 18 9 18 12 20 C15 18 19 18 21 19 V5 C19 4 15 4 12 6 Z", cls: "ni-book" }, { d: "M12 6 V20" }],
  Contact: [{ d: "M3 7 H21 V19 H3 Z" }, { d: "M3 7 L12 14 L21 7", cls: "ni-flap" }],
};

function NavIcon({ label }: { label: string }) {
  const paths = NAV_ICONS[label];
  if (!paths) return null;
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="ni mr-1.5 max-[1439px]:hidden h-[15px] w-[15px] shrink-0 overflow-visible opacity-70 transition-opacity group-hover/nav:opacity-100">
      {paths.map((p, i) => <path key={i} d={p.d} pathLength={1} className={p.cls} />)}
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [mobileSub, setMobileSub] = useState<string | null>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setOpen(false); setMenu(null); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); setMenu(null); } };
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [open]);

  const isActive = (i: Item) => (i.href === "/" ? pathname === "/" : pathname.startsWith(i.href));

  return (
    <>
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "bg-cream/95 shadow-[0_1px_0_rgba(0,0,0,.08)] backdrop-blur" : "bg-cream/90 backdrop-blur-sm"}`}>
      <div className={`container-x flex items-center justify-between transition-all duration-500 ${scrolled ? "h-16" : "h-20"}`}>
        <Link href="/" aria-label={`${company.name} — home`} className="flex items-center gap-3">
          <Image src={asset("/brand/logo.png")} alt="" width={56} height={61} priority unoptimized className={`logo-for-light w-auto transition-all duration-500 ${scrolled ? "h-11" : "h-14"}`} />
          <Image src={asset("/brand/logo-light.png")} alt="" width={56} height={61} unoptimized className={`logo-for-dark w-auto transition-all duration-500 ${scrolled ? "h-11" : "h-14"}`} />
          <span className="whitespace-nowrap font-sans text-[1.02rem] font-bold leading-tight tracking-[0.03em] text-ink min-[400px]:text-[1.1rem] xl:text-[1.2rem]">NDR Structure LLP</span>
        </Link>

        <nav aria-label="Primary" className="ml-auto mr-4 hidden items-center gap-1 lg:flex xl:mr-6">
          {nav.main.map((item) => (
            <div key={item.label} className="relative" onMouseEnter={() => item.children && setMenu(item.label)} onMouseLeave={() => setMenu(null)}>
              <Link href={item.href} aria-haspopup={item.children ? "true" : undefined} aria-expanded={item.children ? menu === item.label : undefined}
                className="group/nav relative flex items-center gap-1 px-2 py-2 text-[0.74rem] font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:text-gold-dark">
                <NavIcon label={item.label} />{item.label}{item.children && <ChevronDown size={13} aria-hidden />}
                {isActive(item) && <motion.span layoutId="nav-indicator" className="absolute inset-x-2 -bottom-0.5 h-px bg-gold" />}
              </Link>
              <AnimatePresence>
                {item.children && menu === item.label && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.2 }}
                    className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-2">
                    <ul className="border-t-2 border-gold bg-white p-2 shadow-2xl">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="block px-4 py-3 transition hover:bg-cream">
                            <span className="block text-sm font-medium text-ink">{c.label}</span>
                            <span className="block text-xs text-muted">{c.desc}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/contact#visit" className="btn btn-gold max-xl:!hidden !px-5 !py-3 !text-[0.7rem] whitespace-nowrap">Book a Consultation</Link>
          <button className="p-2 text-ink lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

    </header>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-nav" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-ink text-white lg:hidden">
            <nav aria-label="Mobile" className="container-x py-8">
              <ul>
                {nav.main.map((item, i) => (
                  <motion.li key={item.label} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }} className="border-b border-white/10">
                    {item.children ? (
                      <>
                        <button className="flex w-full items-center justify-between py-4 font-serif text-2xl" aria-expanded={mobileSub === item.label}
                          onClick={() => setMobileSub(mobileSub === item.label ? null : item.label)}>
                          {item.label}<ChevronDown className={`transition ${mobileSub === item.label ? "rotate-180 text-gold" : ""}`} />
                        </button>
                        {mobileSub === item.label && (
                          <ul className="pb-4 pl-3">
                            {item.children.map((c) => <li key={c.href}><Link href={c.href} className="block py-2 text-white/70 hover:text-gold">{c.label}</Link></li>)}
                          </ul>
                        )}
                      </>
                    ) : (
                      <Link href={item.href} className={`block py-4 font-serif text-2xl ${isActive(item) ? "text-gold" : ""}`}>{item.label}</Link>
                    )}
                  </motion.li>
                ))}
              </ul>
              <Link href="/contact#visit" className="btn btn-gold mt-8 w-full">Book a Consultation</Link>
              <a href={`tel:${company.phone.tel}`} className="mt-4 flex items-center justify-center gap-2 py-3 text-sm text-white/70"><Phone size={16} />{company.phone.value}</a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
