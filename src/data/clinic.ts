// Single source of clinic content.
// DEMO: Lumora Dental is a fictional clinic for a portfolio. Every name, address, number, review and
// qualification below is invented sample data. Values in [BRACKETS] would render as dashed placeholders.

export type Photo = { src: string | null; alt: string; label: string; position?: string };

export const clinic = {
  name: "Lumora Dental",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://lumora-dental-landing-page.vercel.app",
  description:
    "Discover Lumora Dental. Explore our dental services, meet our team and contact us to enquire about an appointment.",
  address: "12 Jalan Lumora, Bangsar, 59000 Kuala Lumpur",
  phone: "+60 3-0000 0000",
  // Left unset on purpose: an invented number could belong to a real person. WhatsApp then lets the visitor pick the contact.
  whatsapp: "[WHATSAPP_NUMBER]",
  whatsappMessage: "Hello Lumora Dental, I would like to enquire about an appointment.",
  hours: ["Mon to Fri, 9 am to 6 pm", "Sat, 9 am to 1 pm", "Sun and public holidays, closed"],
  mapsUrl: "https://www.google.com/maps?q=Bangsar,+Kuala+Lumpur",
  mapEmbedUrl: "https://www.google.com/maps?q=Bangsar,+Kuala+Lumpur&output=embed",
  reviewsUrl: "https://www.google.com/maps?q=Bangsar,+Kuala+Lumpur",
  social: [
    { name: "Instagram", url: "https://www.instagram.com/" },
    { name: "Facebook", url: "https://www.facebook.com/" },
  ],
};

export const photos = {
  hero: { src: "/images/clinic/reception-area-right-side.png", alt: "Lumora Dental reception: a curved white desk under gold pendant lights, green velvet seating and plants", label: "Reception photograph", position: "78% 50%" },
  about: { src: "/images/clinic/waiting-area.png", alt: "The waiting area with a green velvet sofa, a round wooden table and a fiddle-leaf fig", label: "Waiting area photograph", position: "45% 50%" },
} satisfies Record<string, Photo>;

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "treatments", label: "Treatments" },
  { id: "team", label: "Our team" },
  { id: "reviews", label: "Reviews" },
  { id: "contact", label: "Contact" },
];

export const reasons = [
  { title: "Patient-centred care", text: "You are heard, understood and at ease." },
  { title: "A welcoming room", text: "Warm light, wood and plants from the door." },
  { title: "A dedicated team", text: "Every step explained before it happens." },
  { title: "Easy to book", text: "One WhatsApp message finds you a time." },
];

export const treatments = [
  { name: "General dentistry", text: "Check-ups, cleaning and fillings." },
  { name: "Cosmetic dentistry", text: "Shape and shade, gently refined." },
  { name: "Orthodontics", text: "Straighter teeth, a better bite." },
  { name: "Teeth whitening", text: "A brighter shade that suits you." },
  { name: "Restorative dentistry", text: "Crowns, bridges and repairs." },
  { name: "Preventive dentistry", text: "Care that stops problems early." },
];

export const team = [
  {
    name: "Dr. Mei Lin Tan",
    role: "Principal dentist",
    qualifications: "Bachelor of Dental Surgery (BDS)",
    focus: "Cosmetic dentistry and teeth whitening",
    photo: { src: "/images/team/female-dentist-profile.png", alt: "Portrait of Dr. Mei Lin Tan in a white coat at the reception", label: "Dentist portrait", position: "50% 20%" } as Photo,
  },
  {
    name: "Dr. Adam Hakim",
    role: "Dental surgeon",
    qualifications: "Bachelor of Dental Surgery (BDS)",
    focus: "Restorative and preventive dentistry",
    photo: { src: "/images/team/male-dentist-profile.png", alt: "Portrait of Dr. Adam Hakim in a white coat at the reception", label: "Dentist portrait", position: "50% 20%" } as Photo,
  },
];

export const reviews: { quote: string; name: string; source: string }[] = [
  { quote: "I usually dread the dentist, but the room felt calm and Dr. Tan explained every step.", name: "Nurul A.", source: "Google" },
  { quote: "Booked on WhatsApp in the morning and was seen the same afternoon. Very easy.", name: "Jason L.", source: "Google" },
  { quote: "My kids actually like coming here. Gentle, patient and on time.", name: "Priya S.", source: "Facebook" },
];

export const gallery: Photo[] = [
  { src: "/images/clinic/entrance.png", alt: "The clinic entrance, glass doors under the gold Lumora Dental sign", label: "Entrance" },
  { src: "/images/clinic/consultation-room.png", alt: "Consultation room with a wooden desk and two green velvet chairs", label: "Consultation room" },
  { src: "/images/clinic/treatment-room-1.png", alt: "Treatment room with a green dental chair and an X-ray screen", label: "Treatment room" },
  { src: "/images/clinic/x-ray-room.png", alt: "X-ray room with a panoramic imaging machine", label: "X-ray room" },
  { src: "/images/clinic/sterilization-room.png", alt: "Sterilisation room with separate clean and dirty zones and an autoclave", label: "Sterilisation room" },
];

export const faq = [
  { q: "How do I book an appointment?", a: "Message us on WhatsApp and we confirm a time." },
  { q: "What are your opening hours?", a: "Mon to Fri 9 am to 6 pm, Sat 9 am to 1 pm." },
  { q: "Which treatments do you offer?", a: "General, cosmetic and restorative care, braces and whitening." },
  { q: "What should I bring to my first visit?", a: "Your IC, recent X-rays and a list of your medicines." },
  { q: "How can I ask about treatment costs?", a: "Message us on WhatsApp and we explain the options." },
];
