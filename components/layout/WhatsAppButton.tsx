import { WhatsAppIcon } from "@/components/icons/social";

const WHATSAPP_URL = "https://wa.me/923001234567";

export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-[#25D366] p-3.5 text-white shadow-lg shadow-emerald-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-500/40"
    >
      <span className="flex size-6 items-center justify-center">
        <WhatsAppIcon className="size-6" />
      </span>
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-40 group-hover:opacity-100 sm:block">
        Chat with us
      </span>
    </a>
  );
}
