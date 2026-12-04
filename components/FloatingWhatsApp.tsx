import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/site-config";

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    "Hello Royal Wings Tour and Travels, I would like to make an enquiry."
  );

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Royal Wings Tour and Travels on WhatsApp"
        className="group inline-flex min-h-12 items-center gap-2.5 rounded-full border border-gold-300/60 bg-[#15803d] px-4 py-3 text-sm font-semibold text-white shadow-2xl transition-transform hover:scale-105 hover:bg-[#166534]"
      >
        <MessageCircle className="h-5 w-5 shrink-0 text-white" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </div>
  );
}
