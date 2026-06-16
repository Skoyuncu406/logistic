import "./globals.css";

export const metadata = {
  title: "Premium Lojistik | Güvenli ve Kurumsal Taşımacılık",
  description:
    "Evden eve nakliyat, şehirler arası taşımacılık, ofis taşıma ve eşya depolama hizmetlerinde premium lojistik çözümleri.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
