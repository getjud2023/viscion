export default function Loading() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 px-4 py-24 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-hero-radial" />
      <div className="absolute inset-0 bg-grid-fade bg-[size:34px_34px] opacity-30" />
      <div className="relative mx-auto flex min-h-[68vh] max-w-3xl flex-col items-center justify-center text-center">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-10 backdrop-blur">
          <img
            src="/logo.svg"
            alt="Viscion loading"
            width={86}
            height={86}
            className="mx-auto"
            style={{ animation: "brandFlash 1.1s ease-in-out infinite" }}
          />
          <p className="mt-6 font-display text-2xl tracking-[0.2em] text-white">VISCION</p>
          <p className="mt-3 text-sm uppercase tracking-[0.28em] text-slate-300">Preparing your experience</p>
          <div className="mt-7 h-1.5 w-64 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-1/3 rounded-full bg-brand animate-[pulse_1.1s_ease-in-out_infinite]" />
          </div>
        </div>
        <div className="mt-10 grid w-full gap-4 opacity-70 sm:grid-cols-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-20 animate-pulse rounded-2xl bg-white/5" />
          ))}
        </div>
      </div>
    </main>
  );
}
