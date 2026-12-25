import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE = "https://legacy-textiles.vercel.app";
const NAME = "Legacy Textile Solutions";

const PAGES = {
  "/": {
    title: `${NAME} | Textile chemicals in Lahore`,
    description:
      "Textile chemicals for pretreatment, dyeing, printing and finishing, with technical support for manufacturers. Part of Legacy Group of Industries, Lahore.",
  },
  "/about": {
    title: `About us | ${NAME}`,
    description:
      "Legacy Textile Solutions (Pvt) Ltd manufactures and represents textile chemicals, as part of Legacy Group of Industries in Lahore, Pakistan.",
  },
  "/services": {
    title: `Pretreatment, dyeing, printing and finishing chemicals | ${NAME}`,
    description:
      "Scouring, bleaching and desizing agents, dye-house auxiliaries, print pastes and binders, softeners, coatings and denim enzymes, with technical support.",
  },
  "/contact": {
    title: `Contact us for a quote | ${NAME}`,
    description:
      "Ask for a quote or the product catalogue. Call +92 323 5292333, email info@legacy-textiles.com, or visit us at Gajjumatta, Lahore.",
  },
};

const set = (selector, attribute, value) => document.querySelector(selector)?.setAttribute(attribute, value);

// On every page change: go to the top (or to the linked section) and give the
// page its own title and description.
export default function RouteTransitions() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const page = PAGES[path] ?? { title: `Page not found | ${NAME}`, description: PAGES["/"].description };
    document.title = page.title;
    set('meta[name="description"]', "content", page.description);
    for (const p of ["og", "twitter"]) {
      const attribute = p === "og" ? "property" : "name";
      set(`meta[${attribute}="${p}:title"]`, "content", page.title);
      set(`meta[${attribute}="${p}:description"]`, "content", page.description);
    }
    set('link[rel="canonical"]', "href", SITE + path);
    set('meta[property="og:url"]', "content", SITE + path);
  }, [pathname]);

  // "instant", because the smooth scrolling meant for in-page links would
  // otherwise animate the jump to a new page.
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant", block: "start" });
    else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash, key]);

  return null;
}
