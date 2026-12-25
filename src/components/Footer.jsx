import { Link } from "react-router-dom";
import { ADDRESS, EMAIL, PHONE, STAGES } from "../data";

const PAGES = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
];

const link = "inline-flex items-center py-1.5 underline-offset-4 hover:underline max-lg:min-h-11";

export default function Footer() {
  return (
    <footer data-contact className="on-dark bg-ink pt-12 pb-8 lg:pt-14 text-white/90">
      <div className="wrap grid grid-cols-2 gap-x-5 gap-y-9 lg:grid-cols-[1.5fr_0.7fr_0.8fr_1.3fr]">
        <div className="max-sm:col-span-2">
          <p className="mb-3 text-xl font-semibold text-white">Legacy Textile Solutions</p>
          <p className="max-w-sm">
            Smart chemical solutions for textile manufacturers: pretreatment, dyeing, printing and finishing.
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-2 text-lg text-white">Pages</h2>
          <ul>
            {PAGES.map((p) => (
              <li key={p.to}><Link to={p.to} className={link}>{p.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-2 text-lg text-white">Chemicals</h2>
          <ul>
            {STAGES.map((s) => (
              <li key={s.slug}><Link to={`/services#${s.slug}`} className={link}>{s.title}</Link></li>
            ))}
          </ul>
        </div>
        <address className="not-italic max-sm:col-span-2">
          <h2 className="mb-2 text-lg text-white">Get in touch</h2>
          <a href={PHONE.href} className={link}>{PHONE.label}</a>
          <br />
          <a href={EMAIL.href} className={link}>{EMAIL.label}</a>
          <p className="mt-1.5">{ADDRESS}</p>
        </address>
      </div>
      <div className="wrap mt-10 lg:mt-12">
        <p className="flex flex-col gap-1 border-t border-white/25 pt-6 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Legacy Textile Solutions (Pvt) Ltd. All rights reserved.</span>
          <span>Part of Legacy Group of Industries</span>
        </p>
      </div>
    </footer>
  );
}
