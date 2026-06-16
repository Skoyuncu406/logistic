import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from "lucide-react";

export const metadata = {
  title: "İletişim | NovaTrans Premium Lojistik",
  description:
    "NovaTrans ile iletişime geçin. Taşımacılık, nakliyat ve depolama hizmetleri için hızlı teklif alın.",
};

export default function ContactPage() {
  return (
    <main>
      <Navbar />

      <section className="relative overflow-hidden bg-slate-950 px-4 pb-24 pt-40 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.22),transparent_35%)]" />

        <div className="premium-container relative z-10">
          <p className="section-eyebrow">İletişim</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-black tracking-[-0.06em] md:text-7xl">
            Taşıma sürecinizi birlikte planlayalım.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
            Hizmet ihtiyacınızı bize iletin, size en kısa sürede dönüş yaparak
            en uygun taşıma planını hazırlayalım.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="premium-container grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col gap-6">
            <ContactCard
              icon={<Phone />}
              title="Telefon"
              text="+90 555 555 55 55"
              href="tel:+905555555555"
            />

            <ContactCard
              icon={<MessageCircle />}
              title="WhatsApp"
              text="Hızlı teklif ve bilgi için yazın"
              href="https://wa.me/905555555555"
            />

            <ContactCard
              icon={<Mail />}
              title="E-posta"
              text="info@novatrans.com"
              href="mailto:info@novatrans.com"
            />

            <ContactCard
              icon={<MapPin />}
              title="Adres"
              text="İstanbul / Türkiye"
            />

            <ContactCard
              icon={<Clock />}
              title="Çalışma Saatleri"
              text="Haftanın 7 günü hizmet"
            />
          </div>

          <div className="premium-card p-6 md:p-9">
            <h2 className="text-3xl font-black tracking-tight text-slate-950">
              İletişim Formu
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              Bilgilerinizi bırakın, ekibimiz size en kısa sürede ulaşsın.
            </p>

            <form className="mt-8 grid gap-5">
              <div className="grid gap-5 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="Adınız"
                  className="rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-orange-500"
                />

                <input
                  type="text"
                  placeholder="Soyadınız"
                  className="rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-orange-500"
                />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <input
                  type="tel"
                  placeholder="Telefon"
                  className="rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-orange-500"
                />

                <input
                  type="email"
                  placeholder="E-posta"
                  className="rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-orange-500"
                />
              </div>

              <input
                type="text"
                placeholder="Konu"
                className="rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-orange-500"
              />

              <textarea
                placeholder="Mesajınız"
                rows={6}
                className="resize-none rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-orange-500"
              />

              <button type="button" className="premium-button w-full sm:w-fit">
                Mesaj Gönder
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingButtons />
    </main>
  );
}

function ContactCard({ icon, title, text, href }) {
  const content = (
    <div className="premium-card flex gap-5 p-6 transition hover:-translate-y-1 hover:border-orange-200">
      <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-orange-500 text-white">
        {icon}
      </div>

      <div>
        <h3 className="text-lg font-black text-slate-950">{title}</h3>
        <p className="mt-1 leading-6 text-slate-600">{text}</p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} target={href.startsWith("http") ? "_blank" : undefined}>
        {content}
      </a>
    );
  }

  return content;
}
