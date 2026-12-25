import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";

export default function NotFound() {
  return (
    <PageHero title="This page doesn't exist" subtitle="The address may be mistyped, or the page may have moved.">
      <p className="flex flex-wrap items-center gap-x-8 gap-y-3 pb-12 lg:mt-2">
        <Link to="/" className="btn">Go to the home page</Link>
        <Link to="/services" className="text-link py-2">See our chemicals</Link>
      </p>
    </PageHero>
  );
}
