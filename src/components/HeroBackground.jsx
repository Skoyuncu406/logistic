export default function HeroBackground() {
  return (
    <>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/hero-logistics.jpg')",
        }}
      />

      <div className="absolute inset-0 bg-slate-950/65" />

      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/75 to-transparent" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.20),transparent_40%)]" />
    </>
  );
}