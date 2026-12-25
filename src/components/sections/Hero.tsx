import { photos } from "@/data/clinic";
import { PhotoSlot, WhatsAppLink } from "../ui";

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="home-title">
      <div className="container hero__grid">
        <div className="hero__text">
          <h1 id="home-title">A brighter smile begins with a little care.</h1>
          <p className="lead">Thoughtful dental care in a calm, welcoming room, so every visit feels easy.</p>
          <div className="actions">
            <WhatsAppLink>Book an appointment</WhatsAppLink>
            <a className="btn btn--quiet" href="#treatments">Explore treatments</a>
          </div>
        </div>
        <PhotoSlot photo={photos.hero} className="hero__photo" sizes="(min-width: 60rem) 55vw, 100vw" priority />
      </div>
    </section>
  );
}
