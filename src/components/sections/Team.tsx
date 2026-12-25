import { team } from "@/data/clinic";
import { Fact, PhotoSlot, SectionHead } from "../ui";

export default function Team() {
  return (
    <section id="team" className="band" aria-labelledby="team-title">
      <div className="container">
        <SectionHead id="team" title="Meet the team who care." />
        <ul className="team">
          {team.map((d) => (
            <li key={d.name} className="dentist" data-reveal>
              <PhotoSlot photo={d.photo} className="dentist__photo" sizes="(min-width: 60rem) 30vw, 100vw" />
              <h3><Fact value={d.name} /></h3>
              <p className="dentist__role"><Fact value={d.role} /></p>
              <dl>
                <dt>Qualifications</dt><dd><Fact value={d.qualifications} /></dd>
                <dt>Focus</dt><dd><Fact value={d.focus} /></dd>
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
