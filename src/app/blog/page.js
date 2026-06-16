import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";

export const metadata = {
  title: "Blog | NovaTrans Premium Lojistik",
  description:
    "Taşımacılık, nakliyat ve depolama süreçleri hakkında faydalı lojistik blog içerikleri.",
};

const blogs = [
  {
    title: "Evden Eve Nakliyatta Dikkat Edilmesi Gerekenler",
    slug: "evden-eve-nakliyatta-dikkat-edilmesi-gerekenler",
    date: "16 Haziran 2026",
    desc: "Taşınma sürecinde doğru planlama, paketleme ve firma seçimi neden önemlidir?",
    image: "/hero-logistics.jpg",
  },
  {
    title: "Şehirler Arası Taşımacılıkta Güvenli Teslimat",
    slug: "sehirler-arasi-tasimacilikta-guvenli-teslimat",
    date: "16 Haziran 2026",
    desc: "Uzun mesafe taşımacılıkta rota planlama, araç seçimi ve teslimat süreci.",
    image: "/hero-logistics.jpg",
  },
  {
    title: "Eşya Depolama Hizmeti Kimler İçin Uygundur?",
    slug: "esya-depolama-hizmeti-kimler-icin-uygundur",
    date: "16 Haziran 2026",
    desc: "Kısa veya uzun süreli depolama hizmetlerinin avantajları ve kullanım alanları.",
    image: "/hero-logistics.jpg",
  },
];

export default function BlogPage() {
  return (
    <main>
      <Navbar />

      <section className="relative overflow-hidden bg-slate-950 px-4 pb-24 pt-40 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.22),transparent_35%)]" />

        <div className="premium-container relative z-10">
          <p className="section-eyebrow">Blog</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-black tracking-[-0.06em] md:text-7xl">
            Lojistik ve taşımacılık rehberi.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
            Taşınma sürecinizi daha doğru planlamanız için hazırladığımız
            bilgilendirici içerikler.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="premium-container grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <article
              key={blog.slug}
              className="premium-card group overflow-hidden transition duration-300 hover:-translate-y-2 hover:border-orange-200"
            >
              <div className="h-56 overflow-hidden bg-slate-200">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-7">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-500">
                  <CalendarDays size={17} className="text-orange-500" />
                  {blog.date}
                </div>

                <h2 className="mt-4 text-2xl font-black tracking-tight text-slate-950">
                  {blog.title}
                </h2>

                <p className="mt-4 leading-7 text-slate-600">{blog.desc}</p>

                <Link
                  href={`/blog/${blog.slug}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-black text-orange-600 transition group-hover:gap-3"
                >
                  Devamını Oku
                  <ArrowRight size={17} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
      <FloatingButtons />
    </main>
  );
}
