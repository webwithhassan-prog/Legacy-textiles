// QUOTE BAR
// On phones, "Call us" and "Get a quote" stay within reach on long pages. The bar comes up
// only when the menu bar steps aside, so there is never more than one of them on screen,
// and it goes away wherever the page already offers a way to get in touch (data-contact).
// (Styles: "Quote bar" in index.css.)
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { PHONE } from "../data";

export default function QuoteBar() {
  const { pathname } = useLocation();
  const [notNeeded, setNotNeeded] = useState(true);

  useEffect(() => {
    const seen = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setNotNeeded(seen.size > 0);
    });
    document.querySelectorAll("[data-contact]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <aside
      aria-label="Get in touch"
      data-away={notNeeded || undefined}
      className="quote-bar fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white md:hidden"
    >
      <div className="wrap grid grid-cols-2 gap-3 py-1.5">
        <a href={PHONE.href} className="btn btn-line">Call us</a>
        <Link to="/contact#enquiry" className="btn">Get a quote</Link>
      </div>
    </aside>
  );
}
