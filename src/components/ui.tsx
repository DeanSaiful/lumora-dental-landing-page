import Image from "next/image";
import type { Photo } from "@/data/clinic";
import { clinic } from "@/data/clinic";
import { isPlaceholder, whatsappUrl } from "@/lib/whatsapp";

// Unverified values render as a dashed placeholder so they cannot ship unnoticed.
export function Fact({ value }: { value: string }) {
  return isPlaceholder(value) ? <span className="fill">{value}</span> : <>{value}</>;
}

export function PhotoSlot({ photo, className, sizes, priority }: { photo: Photo; className?: string; sizes: string; priority?: boolean }) {
  return (
    <figure className={`photo ${className ?? ""}`} data-slot={photo.label}>
      {photo.src ? (
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} style={{ objectPosition: photo.position }} />
      ) : (
        <figcaption className="photo__label">{photo.label} goes here</figcaption>
      )}
    </figure>
  );
}

export function WhatsAppLink({ children, className = "btn", text = clinic.whatsappMessage }: { children: React.ReactNode; className?: string; text?: string }) {
  return (
    <a className={className} href={whatsappUrl(clinic.whatsapp, text)} target="_blank" rel="noopener noreferrer">
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.43 9.44-9.43a9.38 9.38 0 0 1 9.43 9.44c0 5.2-4.23 9.43-9.44 9.43m8.03-17.47A11.27 11.27 0 0 0 12.05.7C5.8.7.7 5.8.7 12.06c0 2 .52 3.95 1.52 5.67L.6 23.3l5.7-1.5a11.3 11.3 0 0 0 5.74 1.47h.01c6.26 0 11.35-5.1 11.35-11.35 0-3.04-1.18-5.89-3.32-8.04" />
      </svg>
      {children}
    </a>
  );
}

export function SectionHead({ id, title, children }: { id: string; title: string; children?: React.ReactNode }) {
  return (
    <header className="section-head">
      <h2 id={`${id}-title`}>{title}</h2>
      {children && <p className="lead">{children}</p>}
    </header>
  );
}

// External link, or the placeholder text while the URL is unverified.
export function ExtLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  if (isPlaceholder(href)) return <>{children} <span className="fill">{href}</span></>;
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}
