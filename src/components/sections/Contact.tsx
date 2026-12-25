import { clinic } from "@/data/clinic";
import { Fact, WhatsAppLink } from "../ui";

export default function Contact() {
  return (
    <section id="contact" className="band band--olive" aria-labelledby="contact-title">
      <div className="container split">
        <div>
          <h2 id="contact-title">Your next smile starts here.</h2>
          <p className="lead">Message us to plan your visit.</p>
          <WhatsAppLink className="btn btn--light">Book an appointment</WhatsAppLink>
          <dl className="contact">
            <dt>Address</dt><dd><Fact value={clinic.address} /></dd>
            <dt>Phone</dt><dd>{clinic.phone.startsWith("[") ? <Fact value={clinic.phone} /> : <a href={`tel:${clinic.phone.replace(/\s/g, "")}`}>{clinic.phone}</a>}</dd>
            <dt>Opening hours</dt><dd>{clinic.hours.map((h) => <span key={h} className="block"><Fact value={h} /></span>)}</dd>
          </dl>
        </div>
        {clinic.mapEmbedUrl ? (
          <iframe className="map" src={clinic.mapEmbedUrl} title={`Map showing ${clinic.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        ) : (
          <figure className="photo map" data-slot="Map">
            <figcaption className="photo__label">Google Maps embed goes here</figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
