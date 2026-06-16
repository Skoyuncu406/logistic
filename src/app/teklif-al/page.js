import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import {
  Send,
  MapPin,
  Phone,
  User,
  PackageCheck,
  Truck,
  CalendarDays,
} from "lucide-react";

export const metadata = {
  title: "Teklif Al | NovaTrans Premium Lojistik",
  description:
    "Taşınma, nakliyat ve depolama ihtiyaçlarınız için NovaTrans'tan hızlı teklif alın.",
};

export default function QuotePage() {
  return (
    <main>
      <Navbar />

      <section className="relative overflow-hidden bg-slate-950 px-4 pb-24 pt-40 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.22),transparent_35%)]" />

        <div className="premium-container relative z-10">
          <p className="section-eyebrow">Teklif Al</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-black tracking-[-0.06em] md:text-7xl">
            Taşınma sürecinizi hızlıca planlayalım.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
            Formu doldurun, ekibimiz ihtiyacınıza göre size özel taşıma planı ve
            fiyat teklifi hazırlasın.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="premium-container grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="premium-card p-6 md:p-9">
            <h2 className="text-3xl font-black tracking-tight text-slate-950">
              Teklif Formu
            </h2>

            <p className="mt-3 leading-7 text-slate-600">
              Bilgilerinizi eksiksiz girmeniz, size daha doğru teklif
              hazırlanmasını sağlar.
            </p>

            <form className="mt-8 grid gap-5">
              <div className="grid gap-5 md:grid-cols-2">
                <Input icon={<User />} placeholder="Ad Soyad" />
                <Input icon={<Phone />} placeholder="Telefon" type="tel" />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <Input icon={<MapPin />} placeholder="Nereden?" />
                <Input icon={<MapPin />} placeholder="Nereye?" />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <Select
                  icon={<Truck />}
                  defaultValue=""
                  options={[
                    "Evden Eve Nakliyat",
                    "Şehirler Arası Taşıma",
                    "Ofis Taşımacılığı",
                    "Eşya Depolama",
                    "Asansörlü Nakliyat",
                    "Kurumsal Taşıma",
                  ]}
                />

                <Input
                  icon={<CalendarDays />}
                  placeholder="Taşınma Tarihi"
                  type="date"
                />
              </div>

              <textarea
                placeholder="Eşya durumu, kat bilgisi, asansör ihtiyacı veya özel notlar..."
                rows={6}
                className="resize-none rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-orange-500"
              />

              <button type="button" className="premium-button w-full sm:w-fit">
                Teklif Gönder
                <Send size={18} />
              </button>
            </form>
          </div>

          <aside className="space-y-5">
            <div className="premium-card bg-slate-950 p-8 text-white">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500">
                <PackageCheck size={28} />
              </div>

              <h3 className="mt-6 text-3xl font-black tracking-tight">
                Hızlı ve doğru teklif için
              </h3>

              <p className="mt-4 leading-7 text-slate-300">
                Taşınacak eşya miktarı, kat bilgisi, mesafe ve hizmet türü fiyat
                teklifini belirleyen temel detaylardır.
              </p>
            </div>

            <div className="premium-card p-8">
              <h3 className="text-2xl font-black text-slate-950">
                Teklif süreci
              </h3>

              <div className="mt-6 space-y-4">
                {[
                  "Bilgilerinizi inceliyoruz.",
                  "Taşıma ihtiyacınızı analiz ediyoruz.",
                  "Size özel plan ve fiyat hazırlıyoruz.",
                  "Onay sonrası taşıma sürecini başlatıyoruz.",
                ].map((item, index) => (
                  <div key={item} className="flex gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-500 text-sm font-black text-white">
                      {index + 1}
                    </div>
                    <p className="font-bold leading-7 text-slate-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
      <FloatingButtons />
    </main>
  );
}

function Input({ icon, ...props }) {
  return (
    <div className="relative">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500">
        {icon}
      </div>

      <input
        {...props}
        className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-13 pr-5 outline-none transition focus:border-orange-500"
      />
    </div>
  );
}

function Select({ icon, options, ...props }) {
  return (
    <div className="relative">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500">
        {icon}
      </div>

      <select
        {...props}
        className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-13 pr-5 outline-none transition focus:border-orange-500"
      >
        <option value="" disabled>
          Hizmet Türü Seçin
        </option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}
