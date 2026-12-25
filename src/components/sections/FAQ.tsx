import { faq } from "@/data/clinic";
import { Fact } from "../ui";

export default function FAQ() {
  return (
    <section id="faq" className="band band--sand" aria-labelledby="faq-title">
      <div className="container split split--faq">
        <h2 id="faq-title">Questions before your visit.</h2>
        {/* Native <details>: keyboard and screen-reader support without script. */}
        <div className="faq">
          {faq.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p><Fact value={f.a} /></p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
