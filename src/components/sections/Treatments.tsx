import { treatments } from "@/data/clinic";
import { SectionHead, WhatsAppLink } from "../ui";

export default function Treatments() {
  return (
    <section id="treatments" className="band band--sage" aria-labelledby="treatments-title">
      <div className="container">
        <SectionHead id="treatments" title="Complete care for healthier, happier smiles.">
          Ask us about any of them on WhatsApp.
        </SectionHead>
        <ul className="treatments">
          {treatments.map((t, i) => (
            <li key={t.name} className="card" data-reveal style={{ "--i": i } as React.CSSProperties}>
              <h3>{t.name}</h3>
              <p>{t.text}</p>
              <WhatsAppLink className="link" text={`Hello Lumora Dental, I would like to ask about ${t.name.toLowerCase()}.`}>
                Ask about this<span className="visually-hidden">: {t.name}</span>
              </WhatsAppLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
