export const isPlaceholder = (v: string) => v.startsWith("[");

// An unset number still opens WhatsApp with the message, letting the visitor choose the contact.
export function whatsappUrl(number: string, text: string) {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}
