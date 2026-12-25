const STEPS = [
  { title: "Send your requirements", desc: "Tell us your process, substrate and target quantity, in as much detail as you have." },
  { title: "We confirm the match", desc: "Our team maps your requirement to the right product, dosage and application conditions." },
  { title: "Quote and sample plan", desc: "You get a quote with a sample plan, so you can test before committing to volume." },
  { title: "Application test and order", desc: "Run it on your floor, confirm the result, then place the order." },
];

export default function QuoteProcess() {
  return (
    <section className="py-12 sm:py-16 lg:py-24">
      <div className="wrap">
        <h2 className="h-section mb-10">From enquiry to order, in four steps</h2>
        <ol className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.title} className="border-t-2 border-indigo pt-4">
              <h3 className="h-item mb-2">
                {i + 1}. {step.title}
              </h3>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
