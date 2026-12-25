import SoakPhoto from "./SoakPhoto";

const POINTS = [
  { title: "Quality assurance", desc: "Quality control on every batch, so what you order is what performs on the floor." },
  { title: "Technical support", desc: "Our team troubleshoots alongside your process engineers, before and after the sale." },
  { title: "Sustainability", desc: "Environmentally conscious formulations that keep performance and responsibility in balance." },
  { title: "ZDHC Level 3 certified", desc: "Zero Discharge of Hazardous Chemicals, the textile industry's programme for safer chemistry." },
];

export default function WhyUs() {
  return (
    <section className="bg-mist py-12 sm:py-16 lg:py-24">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[5fr_6fr] lg:gap-16">
        <SoakPhoto src="/images/about-fabric.jpg" alt="Hand-dyed fabric swatches" className="relative aspect-[4/3] w-full rounded lg:aspect-[4/5]" />
        <div>
          <h2 className="h-section mb-5">Why manufacturers work with us</h2>
          <p className="mb-8 max-w-xl text-lg lg:text-xl">
            We manufacture and represent textile chemicals. We learn how your process runs, then supply products
            that improve fabric quality, sustainability and performance at each stage.
          </p>
          <dl className="border-t border-line">
            {POINTS.map((p) => (
              <div key={p.title} className="grid gap-x-8 gap-y-1 border-b border-line py-5 sm:grid-cols-[13rem_1fr]">
                <dt className="font-semibold text-ink">{p.title}</dt>
                <dd>{p.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
