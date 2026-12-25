import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { gsap, Observer } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/motion";
import { EMAIL, PHONE, STAGES } from "../data";
import { IconChevron, IconClose, IconMenu } from "./icons";

const navClass = ({ isActive }) =>
  `inline-flex min-h-11 items-center border-b-2 font-semibold transition-colors ${
    isActive ? "border-indigo text-ink" : "border-transparent text-ink/80 hover:text-ink"
  }`;
const menuClass = ({ isActive }) =>
  `block border-b border-line py-3.5 text-2xl font-semibold ${isActive ? "text-indigo" : "text-ink"}`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const header = useRef(null);
  const menuButton = useRef(null);
  const closeTimer = useRef(null);
  const { key, pathname } = useLocation();
  const [atTop, setAtTop] = useState(true);
  const clear = pathname === "/" && atTop && !open;

  // Any navigation closes both menus.
  const [seenKey, setSeenKey] = useState(key);
  if (seenKey !== key) {
    setSeenKey(key);
    setOpen(false);
    setServicesOpen(false);
  }

  const slide = (y) => {
    gsap.to(header.current, { y, duration: prefersReducedMotion() ? 0 : 0.3, ease: "power2.out", overwrite: true });
    // lets the stage bar on Services move up into the free space
    document.documentElement.toggleAttribute("data-menu-away", y !== "0%");
  };

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The bar steps aside while scrolling down and returns on the way up.
  useEffect(() => {
    if (open) return;
    const observer = Observer.create({
      type: "wheel,touch,scroll",
      tolerance: 8,
      onUp: () => slide("0%"),
      onDown: () => {
        if (!servicesOpen && window.scrollY >= 140) slide("-100%");
      },
    });
    return () => observer.kill();
  }, [open, servicesOpen]);

  useEffect(() => {
    if (!open && !servicesOpen) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (open) menuButton.current.focus();
      setOpen(false);
      setServicesOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, servicesOpen]);

  // The page behind the phone menu stays still.
  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const openServices = () => {
    clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const closeServicesSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setServicesOpen(false), 150);
  };

  return (
    <>
      <header ref={header} onFocus={() => slide("0%")} className={`fixed inset-x-0 top-0 z-50 border-b border-line bg-white ${clear ? "nav-clear" : ""}`}>
        <div className="wrap flex h-(--bar) items-center justify-between gap-4 md:justify-start md:gap-6 lg:gap-8 xl:gap-12">
          <Link to="/" className="flex min-h-11 items-center gap-2.5 text-ink md:gap-3">
            <img src="/images/logo-mark.webp" alt="" width="188" height="160" className="h-8 w-auto md:h-10" />
            <span className="leading-tight font-semibold [font-stretch:110%] md:text-lg">Legacy Textile Solutions</span>
          </Link>

          <nav aria-label="Main" className="hidden flex-1 items-center gap-5 md:flex lg:gap-6 xl:gap-8">
            <NavLink to="/" end className={navClass}>Home</NavLink>
            <div
              className="relative flex items-center"
              onMouseEnter={openServices}
              onMouseLeave={closeServicesSoon}
              onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setServicesOpen(false)}
            >
              <NavLink to="/services" className={navClass}>Services</NavLink>
              <button
                type="button"
                aria-label="Show services"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((v) => !v)}
                className="grid h-11 w-8 place-items-center text-body hover:text-ink"
              >
                <IconChevron className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-1/2 w-[23rem] -translate-x-1/2 pt-4">
                  <ul className="rounded border border-line bg-white p-2 shadow-[0_12px_32px_-12px_rgb(35_33_61/0.35)]">
                    {STAGES.map((s) => (
                      <li key={s.slug}>
                        <Link to={`/services#${s.slug}`} className="flex items-center gap-4 rounded p-2.5 hover:bg-mist">
                          <img src={`/images/stage-${s.slug}-phone.webp`} alt="" width="56" height="56" className="h-14 w-14 rounded object-cover object-[50%_80%]" />
                          <span>
                            <span className="block font-semibold text-ink">{s.title}</span>
                            <span className="block text-base leading-snug">{s.menu}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <NavLink to="/about" className={navClass}>About</NavLink>
            <NavLink to="/contact" className={(state) => `${navClass(state)} max-lg:hidden`}>Contact</NavLink>
            <Link to="/contact#enquiry" className="btn ml-auto">Get a quote</Link>
          </nav>

          <button
            ref={menuButton}
            type="button"
            className="-mr-2 grid h-11 w-11 place-items-center rounded bg-white text-ink md:hidden"
            onClick={() => {
              slide("0%");
              setOpen((v) => !v);
            }}
            aria-expanded={open}
            aria-controls="phone-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <IconClose className="h-6 w-6" /> : <IconMenu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      <div id="phone-menu" hidden={!open} className="fixed inset-x-0 top-(--bar) bottom-0 z-40 overflow-y-auto bg-white md:hidden">
        <nav aria-label="Menu" className="wrap pt-2 pb-8">
          <NavLink to="/" end className={menuClass}>Home</NavLink>
          <NavLink to="/services" className={menuClass}>Services</NavLink>
          <ul className="grid grid-cols-2 gap-x-5 border-b border-line py-3">
            {STAGES.map((s) => (
              <li key={s.slug}>
                <Link to={`/services#${s.slug}`} className="flex min-h-12 items-center gap-3 text-lg">
                  <span className="h-5 w-1" style={{ backgroundColor: s.color }} />
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
          <NavLink to="/about" className={menuClass}>About</NavLink>
          <NavLink to="/contact" className={menuClass}>Contact</NavLink>
          <Link to="/contact#enquiry" className="btn mt-6 w-full">Get a quote</Link>
          <p className="mt-4 flex flex-col text-lg">
            <a href={PHONE.href} className="py-2.5 underline underline-offset-4">{PHONE.label}</a>
            <a href={EMAIL.href} className="py-2.5 underline underline-offset-4">{EMAIL.label}</a>
          </p>
        </nav>
      </div>
    </>
  );
}
