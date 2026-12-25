import Gallery from "../Gallery";
import { SectionHead } from "../ui";

export default function ClinicGallery() {
  return (
    <section id="gallery" className="band" aria-labelledby="gallery-title">
      <div className="container">
        <SectionHead id="gallery" title="Step inside the clinic." />
        <Gallery />
      </div>
    </section>
  );
}
