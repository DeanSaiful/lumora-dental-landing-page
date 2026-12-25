import { clinic, reviews } from "@/data/clinic";
import { ExtLink, SectionHead } from "../ui";

export default function Testimonials() {
  return (
    <section id="reviews" className="band band--sage" aria-labelledby="reviews-title">
      <div className="container">
        <SectionHead id="reviews" title="Kind words from our patients." />
        {reviews.length ? (
          <ul className="reviews" tabIndex={0} aria-label="Patient reviews">
            {reviews.map((r) => (
              <li key={r.quote} className="card">
                <blockquote><p>{r.quote}</p></blockquote>
                <p className="reviews__by">{r.name}, on {r.source}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="reviews__empty">
            Read what patients say in our <ExtLink className="link" href={clinic.reviewsUrl}>Google reviews</ExtLink>.
          </p>
        )}
      </div>
    </section>
  );
}
