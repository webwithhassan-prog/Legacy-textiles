import { Link } from "react-router-dom";
import { EMAIL, PHONE } from "../data";
import LoopFilm from "./LoopFilm";

export default function CtaBand({
  title = "Tell us what your process needs",
  text = "Describe your fabric, your process and where colour or performance is falling short. We'll come back with a recommendation.",
  action = "Request a quote",
  message, // already typed into the contact form for the visitor
}) {
  return (
    <section data-contact className="on-dark relative overflow-hidden bg-night py-20 text-white lg:py-32">
      <LoopFilm film="/video/indigo-cloth.mp4" still="/images/indigo-cloth.webp" className="absolute inset-0" />
      {/* keeps the words clear of the brightest folds */}
      <div className="absolute inset-0 bg-night/45" />
      <div className="wrap relative grid items-end gap-8 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div className="max-w-2xl">
          <h2 className="h-section mb-4">{title}</h2>
          <p className="text-lg lg:text-xl">{text}</p>
        </div>
        <div className="flex flex-col items-start gap-3">
          <Link to="/contact#enquiry" state={{ message }} className="btn btn-light">
            {action}
          </Link>
          <p className="flex flex-wrap gap-x-6">
            <a href={PHONE.href} className="py-2 underline underline-offset-4">{PHONE.label}</a>
            <a href={EMAIL.href} className="py-2 underline underline-offset-4">{EMAIL.label}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
