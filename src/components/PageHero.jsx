// `media` fills the right half on a computer. On a phone it runs edge to edge under
// the words, with `children` (links) below it. `short` keeps what follows in the first screen.
export default function PageHero({ title, subtitle, media, short, children }) {
  const half = media ? "lg:w-1/2 lg:pr-16" : "";
  return (
    <section className="on-dark relative bg-night pt-(--bar) text-white/90">
      <div className={`wrap flex flex-col lg:justify-center lg:py-12 ${short ? "lg:min-h-[21rem]" : media ? "lg:min-h-[34rem]" : ""}`}>
        <div className={`${short ? "py-7" : "py-9"} sm:py-12 lg:py-0 ${half}`}>
          <h1 className="h-page max-w-3xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg lg:text-xl">{subtitle}</p>
        </div>
        {media && (
          <div className={`relative -mx-5 ${short ? "aspect-[5/2] sm:aspect-[3/1]" : "aspect-[4/3] sm:aspect-[2/1]"} lg:absolute lg:top-(--bar) lg:right-0 lg:bottom-0 lg:mx-0 lg:aspect-auto lg:w-1/2`}>{media}</div>
        )}
        {children && <div className={`py-3 lg:pt-6 lg:pb-0 ${half}`}>{children}</div>}
      </div>
    </section>
  );
}
