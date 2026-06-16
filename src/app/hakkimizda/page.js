import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Truck,
  Users,
} from "lucide-react";

export const metadata = {
  title: "Hakkımızda | NovaTrans Premium Lojistik",
  description:
    "NovaTrans; güvenli, planlı ve profesyonel taşımacılık hizmetleri sunan premium lojistik firmasıdır.",
};

export default function AboutPage() {
  return (
    <main>
      <Navbar />

      <section className="relative overflow-hidden bg-slate-950 px-4 pb-24 pt-40 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.22),transparent_35%)]" />
        <div className="premium-container relative z-10">
          <p className="section-eyebrow">Hakkımızda</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-black tracking-[-0.06em] md:text-7xl">
            Taşımacılıkta güveni, kaliteyle birleştiriyoruz.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
            NovaTrans, evden eve nakliyat, ofis taşıma, şehirler arası
            taşımacılık ve depolama hizmetlerinde profesyonel çözümler sunar.
          </p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="premium-container grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="overflow-hidden rounded-[36px] bg-slate-100">
            <img
              src="/hero-logistics.jpg"
              alt="NovaTrans lojistik"
              className="h-full min-h-[420px] w-full object-cover"
            />
          </div>

          <div>
            <p className="section-eyebrow">Kurumsal Yaklaşım</p>
            <h2 className="section-title">
              Her taşıma sürecini ayrı bir operasyon olarak yönetiyoruz.
            </h2>
            <p className="section-desc">
              Eşyalarınızın güvenliği, zamanında teslimat ve sorunsuz müşteri
              deneyimi bizim için önceliktir. Bu nedenle her projede doğru ekip,
              doğru araç ve doğru planlama ile hareket ederiz.
            </p>

            <div className="mt-8 grid gap-4">
              {[
                "Profesyonel taşıma ve paketleme ekibi",
                "Planlı operasyon ve süreç takibi",
                "Kurumsal hizmet standardı",
                "Güvenli teslimat yaklaşımı",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="text-orange-500" size={22} />
                  <span className="font-bold text-slate-700">{item}</span>
                </div>
              ))}
            </div>

            <Link href="/teklif-al" className="premium-button mt-9">
              Teklif Al
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="premium-container grid gap-6 md:grid-cols-3">
          <ValueCard
            icon={<ShieldCheck />}
            title="Güven"
            text="Eşyalarınız dikkatli paketleme ve kontrollü taşıma süreciyle korunur."
          />
          <ValueCard
            icon={<Truck />}
            title="Operasyon"
            text="Araç, ekip ve zaman planlaması taşıma öncesinde netleştirilir."
          />
          <ValueCard
            icon={<Users />}
            title="Deneyim"
            text="Profesyonel ekip ile hızlı, temiz ve düzenli hizmet sunulur."
          />
        </div>
      </section>

      <Footer />
      <FloatingButtons />
    </main>
  );
}

function ValueCard({ icon, title, text }) {
  return (
    <div className="premium-card p-8">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500 text-white">
        {icon}
      </div>
      <h3 className="text-2xl font-black text-slate-950">{title}</h3>
      <p className="mt-4 leading-7 text-slate-600">{text}</p>
    </div>
  );
}
