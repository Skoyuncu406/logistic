import {
  Building2,
  Home,
  Warehouse,
  Truck,
  Package,
  Factory,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    title: "Evden Eve Nakliyat",
    desc: "Eşyalarınız profesyonel ambalajlama, dikkatli taşıma ve güvenli teslimat süreciyle yeni adresinize ulaştırılır.",
    icon: Home,
  },
  {
    title: "Şehirler Arası Taşıma",
    desc: "Türkiye genelinde planlı, sigortalı ve zamanında teslimat odaklı uzun mesafe taşımacılık çözümleri.",
    icon: Truck,
  },
  {
    title: "Ofis Taşımacılığı",
    desc: "İş sürekliliğinizi aksatmadan, ekipmanlarınızı düzenli ve kontrollü şekilde yeni ofisinize taşıyoruz.",
    icon: Building2,
  },
  {
    title: "Eşya Depolama",
    desc: "Kısa veya uzun süreli depolama ihtiyaçlarınız için güvenli, temiz ve kontrollü alan çözümleri.",
    icon: Warehouse,
  },
  {
    title: "Asansörlü Nakliyat",
    desc: "Yüksek katlı binalarda hızlı, güvenli ve minimum riskle modern asansörlü taşıma hizmeti.",
    icon: Package,
  },
  {
    title: "Kurumsal Taşıma",
    desc: "Fabrika, banka, arşiv, hastane ve kurum taşımalarında profesyonel operasyon yönetimi.",
    icon: Factory,
  },
];

export default function ServicesSection() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />
      <div className="absolute bottom-10 right-0 h-72 w-72 rounded-full bg-slate-500/10 blur-3xl" />

      <div className="premium-container relative z-10">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="section-eyebrow">Hizmetlerimiz</p>
            <h2 className="section-title">
              Taşımacılıkta güven veren premium çözümler.
            </h2>
          </div>

          <div>
            <p className="section-desc">
              Her taşıma süreci bizim için ayrı bir operasyon planıdır.
              Eşyalarınızın güvenliği, zamanında teslimat ve müşteri memnuniyeti
              hizmet anlayışımızın merkezindedir.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group premium-card p-7 transition duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-orange-500/10"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-orange-400 transition group-hover:bg-orange-500 group-hover:text-white">
                  <Icon size={26} />
                </div>

                <h3 className="text-xl font-black tracking-tight text-slate-950">
                  {service.title}
                </h3>

                <p className="mt-4 min-h-[96px] text-sm leading-7 text-slate-600">
                  {service.desc}
                </p>

                <Link
                  href="/hizmetlerimiz"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-black text-orange-600 transition group-hover:gap-3"
                >
                  Detayları İncele
                  <ArrowRight size={17} />
                </Link>
              </div>
            );
          })}
        </div>

        <div className="mt-16 overflow-hidden rounded-[32px] bg-slate-950 p-8 text-white shadow-2xl shadow-slate-950/20 md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="flex gap-5">
              <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-500 md:flex">
                <ShieldCheck size={28} />
              </div>

              <div>
                <h3 className="text-2xl font-black tracking-tight md:text-3xl">
                  Taşınma sürecinizi profesyonel ekibe bırakın.
                </h3>
                <p className="mt-3 max-w-2xl leading-7 text-slate-300">
                  Ücretsiz ön görüşme ile ihtiyacınızı analiz edelim, size en
                  doğru taşıma planını ve teklifini hazırlayalım.
                </p>
              </div>
            </div>

            <Link href="/teklif-al" className="premium-button whitespace-nowrap">
              Teklif Al
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}