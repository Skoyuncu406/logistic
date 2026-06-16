import Link from "next/link";
import { Truck, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="premium-container grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-500">
              <Truck size={24} />
            </div>

            <div>
              <h2 className="text-xl font-black">
                Nova<span className="text-orange-500">Trans</span>
              </h2>
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">
                Premium Lojistik
              </p>
            </div>
          </Link>

          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
            Evden eve nakliyat, ofis taşıma, şehirler arası taşımacılık ve eşya
            depolama hizmetlerinde güvenilir lojistik çözümleri.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white">
            Sayfalar
          </h3>

          <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
            <Link href="/" className="hover:text-orange-400">
              Ana Sayfa
            </Link>
            <Link href="/hakkimizda" className="hover:text-orange-400">
              Hakkımızda
            </Link>
            <Link href="/hizmetlerimiz" className="hover:text-orange-400">
              Hizmetlerimiz
            </Link>
            <Link href="/blog" className="hover:text-orange-400">
              Blog
            </Link>
            <Link href="/iletisim" className="hover:text-orange-400">
              İletişim
            </Link>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white">
            Hizmetler
          </h3>

          <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
            <span>Evden Eve Nakliyat</span>
            <span>Şehirler Arası Taşıma</span>
            <span>Asansörlü Nakliyat</span>
            <span>Ofis Taşımacılığı</span>
            <span>Eşya Depolama</span>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white">
            İletişim
          </h3>

          <div className="mt-5 flex flex-col gap-4 text-sm text-slate-400">
            <a href="tel:+905555555555" className="flex gap-3 hover:text-orange-400">
              <Phone size={18} className="text-orange-500" />
              +90 555 555 55 55
            </a>

            <a
              href="mailto:info@novatrans.com"
              className="flex gap-3 hover:text-orange-400"
            >
              <Mail size={18} className="text-orange-500" />
              info@novatrans.com
            </a>

            <div className="flex gap-3">
              <MapPin size={18} className="shrink-0 text-orange-500" />
              <span>İstanbul / Türkiye</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <div className="premium-container flex flex-col gap-3 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 NovaTrans. Tüm hakları saklıdır.</p>
          <Link href="/admin/login" className="hover:text-orange-400">
            Admin Giriş
          </Link>
        </div>
      </div>
    </footer>
  );
}