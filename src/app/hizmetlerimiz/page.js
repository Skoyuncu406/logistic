import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import Link from "next/link";
import {
  Home,
  Truck,
  Building2,
  Warehouse,
  Package,
  Factory,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export const metadata = {
  title: "Hizmetlerimiz | NovaTrans Premium Lojistik",
  description:
    "Evden eve nakliyat, şehirler arası taşıma, ofis taşımacılığı, eşya depolama ve kurumsal lojistik hizmetleri.",
};

const services = [
  {
    title: "Evden Eve Nakliyat",
    desc: "Eşyalarınızın güvenli, düzenli ve planlı şekilde yeni adresinize taşınmasını sağlıyoruz.",
    icon: Home,
    features: ["Profesyonel paketleme", "Düzenli yükleme", "Güvenli teslimat"],
  },
  {
    title: "Şehirler Arası Taşıma",
    desc: "Türkiye geneline uzanan taşıma ağımızla uzun mesafe taşımacılıkta güvenilir çözümler sunuyoruz.",
    icon: Truck,
    features: ["Rota planlama", "Zamanında teslimat", "Kontrollü taşıma"],
  },
  {
    title: "Ofis Taşımacılığı",
    desc: "Ofis mobilyaları, teknolojik ekipmanlar ve arşivlerinizi iş akışınızı bozmadan taşıyoruz.",
    icon: Building2,
    features: ["Hızlı operasyon", "Ekipman güvenliği", "Kurumsal planlama"],
  },
  {
    title: "Eşya Depolama",
    desc: "Kısa veya uzun süreli depolama ihtiyaçlarınız için güvenli ve düzenli alan çözümleri sunuyoruz.",
    icon: Warehouse,
    features: ["Temiz alan", "Güvenli saklama", "Esnek süre"],
  },
  {
    title: "Asansörlü Nakliyat",
    desc: "Yüksek katlı binalarda modern asansör sistemiyle hızlı ve risksiz taşıma sağlıyoruz.",
    icon: Package,
    features: ["Hızlı taşıma", "Minimum risk", "Modern ekipman"],
  },
  {
    title: "Kurumsal Taşıma",
    desc: "Fabrika, banka, hastane, arşiv ve kurum taşımalarında profesyonel operasyon yönetimi.",
    icon: Factory,
    features: ["Proje planlama", "Ekip koordinasyonu", "Kurumsal teslimat"],
  },
];

export default function ServicesPage() {
  return (
    <main>
      <Navbar />

      <section className="relative overflow-hidden bg-slate-950 px-4 pb-24 pt-40 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.22),transparent_35%)]" />

        <div className="premium-container relative z-10">
          <p className="section-eyebrow">Hizmetlerimiz</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-black tracking-[-0.06em] md:text-7xl">
            İhtiyacınıza özel profesyonel taşıma çözümleri.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
            Evden eve nakliyattan kurumsal taşımacılığa kadar tüm süreçleri
            planlı, güvenli ve kaliteli hizmet anlayışıyla yönetiyoruz.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="premium-container grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group premium-card flex flex-col p-8 transition duration-300 hover:-translate-y-2 hover:border-orange-200"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-orange-400 transition group-hover:bg-orange-500 group-hover:text-white">
                  <Icon size={27} />
                </div>

                <h2 className="text-2xl font-black tracking-tight text-slate-950">
                  {service.title}
                </h2>

                <p className="mt-4 leading-7 text-slate-600">{service.desc}</p>

                <div className="mt-6 space-y-3">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <CheckCircle2 size={19} className="text-orange-500" />
                      <span className="text-sm font-bold text-slate-700">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/teklif-al"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-black text-orange-600 transition group-hover:gap-3"
                >
                  Bu Hizmet İçin Teklif Al
                  <ArrowRight size={17} />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="premium-container">
          <div className="overflow-hidden rounded-[36px] bg-slate-950 p-8 text-white md:p-14">
            <div className="max-w-3xl">
              <p className="section-eyebrow">Profesyonel Destek</p>
              <h2 className="mt-4 text-4xl font-black tracking-[-0.05em] md:text-6xl">
                Hangi hizmete ihtiyacınız olduğunu birlikte belirleyelim.
              </h2>
              <p className="mt-6 text-lg leading-8 text-slate-300">
                Taşınma sürecinizin kapsamını bize iletin, size en doğru hizmet
                planını hazırlayalım.
              </p>

              <Link href="/teklif-al" className="premium-button mt-8">
                Teklif Al
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingButtons />
    </main>
  );
}
