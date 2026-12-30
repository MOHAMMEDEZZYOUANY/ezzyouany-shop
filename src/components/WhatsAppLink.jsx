import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "../utils/contact";

export default function WhatsAppLink() {
  return (
    <a
      className="whatsapp-link"
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with EZZYOUANY Shop on WhatsApp"
    >
      <MessageCircle size={20} />
      <span>WhatsApp</span>
    </a>
  );
}
