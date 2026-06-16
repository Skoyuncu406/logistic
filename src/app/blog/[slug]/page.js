import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import Link from "next/link";
import { ArrowLeft, CalendarDays } from "lucide-react";

const blogs = [
  {
    title: "Evden Eve Nakliyatta Dikkat Edilmesi Gerekenler",
    slug: "evden-eve-nakliyatta-dikkat-edilmesi-gerekenler",
    date: "16 Haziran 2026",
    image: "/hero-logistics.jpg",
    content: [
      "Evden eve nakliyat süreci doğru planlandığında çok daha hızlı, güvenli ve sorunsuz ilerler. Taşınma öncesinde eşya listesi çıkarmak, paketleme ihtiyaçlarını belirlemek ve taşıma günü için net bir plan oluşturmak oldukça önemlidir.",
      "Profesyonel bir nakliyat firması, eşyalarınızı türüne göre paketler, taşıma aracına doğru şekilde yerleştirir ve teslimat sürecini kontrollü şekilde tamamlar.",
      "Özellikle kırılacak eşyalar, elektronik cihazlar ve büyük mobilyalar için doğru ambalajlama malzemeleri kullanılmalıdır. Bu sayede taşıma sırasında oluşabilecek riskler minimuma iner.",
    ],
  },
  {
    title: "Şehirler Arası Taşımacılıkta Güvenli Teslimat",
    slug: "sehirler-arasi-tasimacilikta-guvenli-teslimat",
    date: "16 Haziran 2026",
    image: "/hero-logistics.jpg",
    content: [
      "Şehirler arası taşımacılık, kısa mesafe taşımalara göre daha detaylı planlama gerektirir. Rota, araç seçimi, paketleme kalitesi ve teslimat zamanı bu sürecin en önemli parçalarıdır.",
      "Uzun mesafelerde eşyaların araç içinde sabitlenmesi, doğru şekilde istiflenmesi ve taşıma boyunca korunması gerekir.",
      "Profesyonel lojistik yönetimi sayesinde teslimat süreci daha güvenli ve takip edilebilir hale gelir.",
    ],
  },
  {
    title: "Eşya Depolama Hizmeti Kimler İçin Uygundur?",
    slug: "esya-depolama-hizmeti-kimler-icin-uygundur",
    date: "16 Haziran 2026",
    image: "/hero-logistics.jpg",
    content: [
      "Eşya depolama hizmeti, taşınma süreci tamamlanmadan eşyalarını güvenli bir alanda saklamak isteyen kişiler için ideal bir çözümdür.",
      "Kısa veya uzun süreli depolama ihtiyaçlarında temiz, güvenli ve düzenli alanlar tercih edilmelidir.",
      "Depolama hizmeti özellikle ev yenileme, şehir değişikliği, fazla eşya yönetimi veya kurumsal arşiv saklama ihtiyaçlarında avantaj sağlar.",
    ],
  },
];

export default function BlogDetailPage({ params }) {
  const blog = blogs.find((item) => item.slug === params.slug);

  if (!blog) {
    return (
      <main>
        <Navbar />

        <section className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white">
          <div className="text-center">
            <p className="section-eyebrow">Blog Bulunamadı</p>
            <h1 className="mt-4 text-5xl font-black tracking-[-0.06em]">
              Aradığınız içerik bulunamadı.
            </h1>
            <Link href="/blog" className="premium-button mt-8">
              Bloga Dön
            </Link>
          </div>
        </section>

        <Footer />
        <FloatingButtons />
      </main>
    );
  }

  return (
    <main>
      <Navbar />

      <section className="relative overflow-hidden bg-slate-950 px-4 pb-24 pt-40 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.22),transparent_35%)]" />

        <div className="premium-container relative z-10">
          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-2 text-sm font-black text-orange-400"
          >
            <ArrowLeft size={17} />
            Bloga Dön
          </Link>

          <div className="flex items-center gap-2 text-sm font-bold text-slate-400">
            <CalendarDays size={17} className="text-orange-500" />
            {blog.date}
          </div>

          <h1 className="mt-5 max-w-4xl text-5xl font-black tracking-[-0.06em] md:text-7xl">
            {blog.title}
          </h1>
        </div>
      </section>

      <section className="bg-white py-24">
        <article className="premium-container max-w-4xl">
          <div className="mb-12 overflow-hidden rounded-[36px] bg-slate-100">
            <img
              src={blog.image}
              alt={blog.title}
              className="h-[420px] w-full object-cover"
            />
          </div>

          <div className="space-y-7 text-lg leading-9 text-slate-700">
            {blog.content.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-14 rounded-[32px] bg-slate-950 p-8 text-white">
            <h2 className="text-3xl font-black tracking-tight">
              Taşınma süreciniz için destek alın.
            </h2>
            <p className="mt-4 leading-7 text-slate-300">
              Profesyonel ekibimizden hızlı teklif alarak sürecinizi güvenle
              planlayabilirsiniz.
            </p>
            <Link href="/teklif-al" className="premium-button mt-7">
              Teklif Al
            </Link>
          </div>
        </article>
      </section>

      <Footer />
      <FloatingButtons />
    </main>
  );
}
