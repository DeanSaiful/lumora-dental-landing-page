import { clinic, nav } from "@/data/clinic";
import { Logo } from "../Navbar";
import { ExtLink, Fact } from "../ui";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo />
          <p>Thoughtful dental care in a welcoming room.</p>
        </div>
        <nav aria-label="Footer">
          <h2>Explore</h2>
          <ul>{nav.filter((n) => n.id !== "reviews").map((n) => <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>)}</ul>
        </nav>
        <div>
          <h2>Visit</h2>
          <p><Fact value={clinic.address} /></p>
          <p><Fact value={clinic.phone} /></p>
          {clinic.hours.map((h) => <p key={h}><Fact value={h} /></p>)}
        </div>
        <div>
          <h2>Follow</h2>
          <ul>{clinic.social.map((s) => <li key={s.name}><ExtLink href={s.url}>{s.name}</ExtLink></li>)}</ul>
        </div>
      </div>
      <div className="container footer__base">
        <p>© {new Date().getFullYear()} {clinic.name}</p>
        <p>Demo site: Lumora Dental is a fictional clinic. Names, details and reviews are samples.</p>
      </div>
    </footer>
  );
}
