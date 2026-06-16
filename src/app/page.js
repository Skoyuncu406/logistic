import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import FloatingButtons from "@/components/FloatingButtons";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ServicesSection />
      <WhyUsSection />
      <ProcessSection />
      <FinalCta />
      <Footer />
      <FloatingButtons />
    </main>
  );
}

function WhyUsSection() {
  const items = [
    {
      number: "01",
      title: "Planlı Operasyon",
      text: "Taşıma öncesi ihtiyaç analizi yapılır, ekip ve araç planlaması netleştirilir.",
    },
    {
      number: "02",
      title: "Güvenli Paketleme",
      text: "Eşyalarınız türüne göre doğru malzemelerle korunur ve taşımaya hazırlanır.",
    },
    {
      number: "03",
      title: "Zamanında Teslimat",
      text: "Süreç boyunca kontrollü ilerlenir ve teslimat planlanan zamanda tamamlanır.",
    },
  ];

  return (
    <section className="bg-white py-24">
      <div className="premium-container">
        <div className="max-w-3xl">
          <p className="section-eyebrow">Neden Biz?</p>
          <h2 className="section-title">
            Sadece taşıma değil, güven veren bir hizmet deneyimi.
          </h2>
          <p className="section-desc">
            Premium lojistik anlayışımız; düzenli süreç yönetimi, profesyonel
            ekip ve müşteri memnuniyeti üzerine kuruludur.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <div key={item.number} className="premium-card p-7">
              <p className="text-sm font-black text-orange-500">
                {item.number}
              </p>
              <h3 className="mt-5 text-2xl font-black tracking-tight text-slate-950">
                {item.title}
              </h3>
              <p className="mt-4 leading-7 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const steps = [
    "İhtiyacınızı analiz ediyoruz.",
    "Size özel taşıma planı hazırlıyoruz.",
    "Profesyonel paketleme ve yükleme yapıyoruz.",
    "Güvenli teslimatla süreci tamamlıyoruz.",
  ];

  return (
    <section className="bg-slate-950 py-24 text-white">
      <div className="premium-container">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="section-eyebrow">Süreç Yönetimi</p>
            <h2 className="mt-3 text-4xl font-black tracking-[-0.04em] md:text-5xl">
              Her adım kontrollü, her detay planlı.
            </h2>
          </div>

          <div className="grid gap-4">
            {steps.map((step, index) => (
              <div
                key={step}
                className="flex gap-5 rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-500 font-black">
                  {index + 1}
                </div>
                <p className="text-lg font-bold text-slate-200">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="bg-white py-24">
      <div className="premium-container">
        <div className="overflow-hidden rounded-[36px] bg-gradient-to-br from-slate-950 to-slate-800 p-8 text-white md:p-14">
          <div className="max-w-3xl">
            <p className="section-eyebrow">Teklif Al</p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.05em] md:text-6xl">
              Taşınma süreciniz için profesyonel destek alın.
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              İhtiyacınızı bize iletin, size en uygun taşıma planını ve fiyat
              teklifini hızlıca hazırlayalım.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href="/teklif-al" className="premium-button">
                Teklif Formuna Git
              </a>
              <a href="tel:+905555555555" className="premium-outline-button">
                Hemen Ara
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
