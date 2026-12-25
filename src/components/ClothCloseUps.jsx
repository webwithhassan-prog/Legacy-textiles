import FilmOnce from "./FilmOnce";
import { CLOSE_UPS } from "../data";

export default function ClothCloseUps() {
  return (
    <section className="on-dark bg-night py-12 text-white/90 sm:py-16 lg:py-24">
      <div className="wrap">
        <div className="mb-10 grid gap-4 lg:grid-cols-2 lg:gap-8">
          <h2 className="h-section">Prepared cloth takes colour evenly</h2>
          <p className="max-w-xl text-lg lg:text-xl">
            Natural waxes and size keep water out of raw cotton. Once they are gone, water and dye reach every
            fibre, and the shade comes out level.
          </p>
        </div>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-8">
          <FilmOnce {...CLOSE_UPS.wetting} />
          <FilmOnce {...CLOSE_UPS.uptake} />
        </div>
      </div>
    </section>
  );
}
