import { reasons } from "@/data/clinic";

export default function WhyChooseUs() {
  return (
    <section className="band band--sand" aria-labelledby="why-title">
      <div className="container">
        <h2 id="why-title" className="visually-hidden">Why choose Lumora Dental</h2>
        <ol className="reasons">
          {reasons.map((r, i) => (
            <li key={r.title} data-reveal style={{ "--i": i } as React.CSSProperties}>
              <span className="reasons__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
