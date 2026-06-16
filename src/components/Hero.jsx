import Link from "next/link";
import { ArrowRight, ShieldCheck, Clock, PackageCheck } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-slate-950 pt-20">
      <HeroBackground />

      <div className="premium-container relative z-10 flex min-h-[calc(100vh-80px)] items-center">
        <div className="max-w-4xl py-20">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-slate-200 backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-orange-500" />
            Türkiye Geneli Premium Taşımacılık
          </div>

          <h1 className="text-5xl font-black leading-[0.95] tracking-[-0.06em] text-white md:text-7xl">
            Güvenli, hızlı ve kurumsal lojistik çözümleri.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
            Evden eve nakliyat, şehirler arası taşımacılık, ofis taşıma ve eşya
            depolamada profesyonel ekip, modern araç filosu ve premium hizmet
            anlayışı.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link href="/teklif-al" className="premium-button">
              Hemen Teklif Al
              <ArrowRight size={19} />
            </Link>

            <Link href="/hizmetlerimiz" className="premium-outline-button">
              Hizmetleri İncele
            </Link>
          </div>

          <div className="mt-12 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
            <InfoCard value="7/24" label="Destek ve planlama" />
            <InfoCard value="100%" label="Güvenli taşıma" />
            <InfoCard value="81 İl" label="Yaygın hizmet ağı" />
          </div>
        </div>
      </div>

      <div className="premium-container relative z-20 -mt-10 hidden pb-10 lg:block">
        <div className="grid gap-5 lg:grid-cols-3">
          <FeatureCard
            icon={<ShieldCheck size={24} />}
            title="Sigortalı Taşımacılık"
            text="Eşyalarınız profesyonel paketleme ve güvenli taşıma süreciyle korunur."
          />

          <FeatureCard
            icon={<Clock size={24} />}
            title="Zamanında Teslimat"
            text="Planlı operasyon yönetimi ile süreçler net, hızlı ve kontrollüdür."
          />

          <FeatureCard
            icon={<PackageCheck size={24} />}
            title="Profesyonel Ekip"
            text="Deneyimli personel, modern ekipman ve kurumsal hizmet standardı."
          />
        </div>
      </div>
    </section>
  );
}

function HeroBackground() {
  return (
    <>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/hero-logistics.jpg')",
        }}
      />

      <div className="absolute inset-0 bg-slate-950/45" />

      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/75 to-slate-950/20" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(249,115,22,0.24),transparent_35%)]" />

      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-slate-950 to-transparent" />
    </>
  );
}

function InfoCard({ value, label }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-xl">
      <p className="text-3xl font-black text-white">{value}</p>
      <p className="mt-1 text-sm font-medium text-slate-300">{label}</p>
    </div>
  );
}

function FeatureCard({ icon, title, text }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500 text-white">
        {icon}
      </div>

      <h3 className="text-lg font-black text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
    </div>
  );
}