"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Truck, Search, ArrowRight } from "lucide-react";

const services = [
  "Evden Eve Nakliyat",
  "Şehirler Arası Taşıma",
  "Ofis Taşımacılığı",
  "Eşya Depolama",
  "Asansörlü Nakliyat",
  "Kurumsal Taşıma",
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredServices = services.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-slate-950/90 shadow-2xl shadow-slate-950/20 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="premium-container flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500 text-white shadow-lg shadow-orange-500/30">
              <Truck size={25} />
            </div>

            <div>
              <h2 className="text-xl font-black text-white">
                Nova<span className="text-orange-500">Trans</span>
              </h2>
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">
                Premium Lojistik
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {[
              ["Ana Sayfa", "/"],
              ["Hakkımızda", "/hakkimizda"],
              ["Hizmetlerimiz", "/hizmetlerimiz"],
              ["Blog", "/blog"],
              ["İletişim", "/iletisim"],
            ].map(([name, href]) => (
              <Link
                key={href}
                href={href}
                className="relative text-sm font-semibold text-slate-200 transition hover:text-orange-400"
              >
                {name}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button
              onClick={() => setSearchOpen(true)}
              className="group flex h-11 items-center overflow-hidden rounded-full border border-white/10 bg-white/5 text-white transition-all duration-300 hover:w-56 hover:border-orange-500 hover:bg-white/10"
              aria-label="Hizmet ara"
            >
              <div className="flex h-11 w-11 items-center justify-center">
                <Search size={18} />
              </div>

              <span className="w-0 overflow-hidden whitespace-nowrap text-sm font-bold transition-all duration-300 group-hover:w-32">
                Hizmet Ara
              </span>
            </button>

            <Link href="/teklif-al" className="premium-button px-6 py-3 text-sm">
              Teklif Al
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setSearchOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-orange-500"
              aria-label="Hizmet ara"
            >
              <Search size={20} />
            </button>

            <button
              onClick={() => setMobileOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-orange-500"
              aria-label="Menüyü aç"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-[70] bg-slate-950">
          <div className="flex items-center justify-between border-b border-white/10 p-5">
            <div>
              <h2 className="text-xl font-black text-white">Menü</h2>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
                NovaTrans
              </p>
            </div>

            <button
              onClick={() => setMobileOpen(false)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white"
              aria-label="Menüyü kapat"
            >
              <X size={22} />
            </button>
          </div>

          <nav className="flex flex-col px-5 pt-4">
            {[
              ["Ana Sayfa", "/"],
              ["Hakkımızda", "/hakkimizda"],
              ["Hizmetlerimiz", "/hizmetlerimiz"],
              ["Blog", "/blog"],
              ["İletişim", "/iletisim"],
            ].map(([name, href]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-white/10 py-5 text-lg font-bold text-white transition hover:text-orange-400"
              >
                {name}
              </Link>
            ))}

            <Link
              href="/teklif-al"
              onClick={() => setMobileOpen(false)}
              className="premium-button mt-8 w-full"
            >
              Teklif Al
              <ArrowRight size={18} />
            </Link>
          </nav>
        </div>
      )}

      {searchOpen && (
        <div className="fixed inset-0 z-[80] bg-slate-950/80 px-4 backdrop-blur-xl">
          <div className="mx-auto mt-24 w-full max-w-2xl rounded-[32px] bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black text-slate-950">
                  Hizmet Ara
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  İhtiyacınız olan taşıma hizmetini hızlıca bulun.
                </p>
              </div>

              <button
                onClick={() => {
                  setSearchOpen(false);
                  setSearch("");
                }}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700"
                aria-label="Aramayı kapat"
              >
                <X size={20} />
              </button>
            </div>

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Örn: depolama, ofis taşıma..."
              className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none transition focus:border-orange-500"
              autoFocus
            />

            <div className="mt-5 space-y-2">
              {filteredServices.map((service) => (
                <Link
                  key={service}
                  href="/hizmetlerimiz"
                  onClick={() => {
                    setSearchOpen(false);
                    setSearch("");
                  }}
                  className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-4 font-bold text-slate-700 transition hover:bg-orange-50 hover:text-orange-600"
                >
                  {service}
                  <ArrowRight size={17} />
                </Link>
              ))}

              {filteredServices.length === 0 && (
                <p className="rounded-2xl bg-slate-50 px-4 py-4 text-sm text-slate-500">
                  Sonuç bulunamadı.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}