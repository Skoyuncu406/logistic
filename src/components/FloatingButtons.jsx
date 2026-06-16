import { MessageCircle, PhoneCall } from "lucide-react";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      <a
        href="tel:+905442030662"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-slate-950 text-white shadow-xl shadow-slate-950/20 transition hover:-translate-y-1 hover:bg-orange-500"
        aria-label="Telefon ile ara"
      >
        <span className="absolute right-16 hidden whitespace-nowrap rounded-full bg-slate-950 px-4 py-2 text-sm font-bold text-white shadow-xl md:group-hover:block">
          Hemen Ara
        </span>
        <PhoneCall size={24} />
      </a>

      <a
        href="https://wa.me/905442030662"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl shadow-green-500/20 transition hover:-translate-y-1"
        aria-label="WhatsApp"
      >
        <span className="absolute right-16 hidden whitespace-nowrap rounded-full bg-green-500 px-4 py-2 text-sm font-bold text-white shadow-xl md:group-hover:block">
          WhatsApp
        </span>
        <MessageCircle size={25} />
      </a>
    </div>
  );
}