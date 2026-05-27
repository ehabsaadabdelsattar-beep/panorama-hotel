import { defaultBookingMessage, whatsappLink } from "@/lib/whatsapp";
import { MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink(defaultBookingMessage)}
      target="_blank"
      rel="noreferrer"
      aria-label="Book via WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-luxe transition hover:scale-105"
    >
      <MessageCircle className="size-6" />
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/60" />
    </a>
  );
}
