export const WHATSAPP_NUMBER = "201026296556"; // TODO: replace with real number
export const CONTACT_EMAIL = "reservations@panoramahotels.com";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const defaultBookingMessage = `Hello Panorama Resort,

I would like to check room availability.

Check-in:
Check-out:
Guests:
Room Type:

Please send me the best available offer.`;

export function roomBookingMessage(room: string) {
  return `Hello Panorama Resort,

I would like to book the ${room}.

Check-in:
Check-out:
Guests:

Please send me availability and the best rate.`;
}
