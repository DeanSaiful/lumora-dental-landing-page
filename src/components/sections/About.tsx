import { photos } from "@/data/clinic";
import { PhotoSlot } from "../ui";

export default function About() {
  return (
    <section id="about" className="band" aria-labelledby="about-title">
      <div className="container split">
        <PhotoSlot photo={photos.about} className="about__photo" sizes="(min-width: 60rem) 45vw, 100vw" />
        <div className="about__text" data-reveal>
          <h2 id="about-title">A little more care in every smile.</h2>
          {/* Draft copy: the clinic must approve its own introduction. */}
          <p className="lead">We believe a good dental visit starts with feeling comfortable and cared for.</p>
          <p>Our aim is thoughtful dentistry in a room that feels nothing like a hospital: warm wood, soft light and plants by the window.</p>
          <a className="link" href="#gallery">Discover our clinic</a>
        </div>
      </div>
    </section>
  );
}
