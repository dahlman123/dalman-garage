import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-black">

      {/* Bakgrund */}
      <Image
        src="/images/audi.jpg"
        alt="Audi Coupé quattro"
        fill
        priority
        className="object-cover object-right opacity-40 scale-110"
      />

      {/* Svart overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Röd glow vänster */}
      <div className="absolute -left-40 top-1/2 h-[700px] w-[700px] -translate-y-1/2 rounded-full bg-red-700/20 blur-[180px]" />

      {/* Mörk toning nederkant */}
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black via-black/80 to-transparent" />

      {/* Innehåll */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl items-center px-8">

        {/* Vänster sida */}
        <div className="max-w-3xl">

          <Image
            src="/images/hero/logo.png"
            alt="Dalman Garage"
            width={850}
            height={850}
            priority
            className="mb-12 w-full max-w-[650px] drop-shadow-[0_0_80px_rgba(220,38,38,0.55)]"
          />

          <p className="mb-6 uppercase tracking-[0.6em] text-red-500 font-bold">
            AUDI COUPÉ QUATTRO • 1987
          </p>

          <h1 className="leading-none font-black text-white">
            <span className="block text-7xl md:text-8xl xl:text-[9rem]">
              QUATTRO
            </span>

            <span className="block text-red-600 text-6xl md:text-7xl xl:text-[7rem]">
              PROJECT
            </span>
          </h1>

          <p className="mt-10 max-w-xl text-xl leading-9 text-zinc-300">
            En komplett dokumentation av renoveringen från rostig lada
            till fabriksny klassiker.
          </p>

          <div className="mt-14 flex flex-wrap gap-6">

            <Link
              href="/projekt"
              className="rounded-2xl bg-red-600 px-10 py-5 text-lg font-bold transition duration-300 hover:scale-105 hover:bg-red-700"
            >
              Följ projektet
            </Link>

            <Link
              href="/youtube"
              className="rounded-2xl border border-white/30 px-10 py-5 text-lg font-semibold text-white transition duration-300 hover:border-red-600 hover:bg-red-600"
            >
              YouTube
            </Link>

          </div>

        </div>

      </div>      {/* Stor text i bakgrunden */}
      <div className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 xl:block">

        <h2 className="select-none text-[13rem] font-black uppercase leading-none text-white/[0.04]">
          AUDI
        </h2>

        <h2 className="-mt-8 select-none text-[10rem] font-black uppercase leading-none text-red-600/[0.05]">
          QUATTRO
        </h2>

      </div>

      {/* Bil-highlight */}
      <div className="pointer-events-none absolute bottom-0 right-0 hidden h-[90%] w-[55%] xl:block">

        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-black/30" />

        <div className="absolute bottom-10 right-10 rounded-full bg-red-600/10 blur-[140px] h-96 w-96" />

      </div>

      {/* Scroll-indikator */}

      <div className="absolute bottom-10 left-1/2 z-30 -translate-x-1/2">

        <div className="flex flex-col items-center">

          <span className="mb-4 text-xs uppercase tracking-[0.5em] text-zinc-500">
            Scroll
          </span>

          <div className="flex h-16 w-10 justify-center rounded-full border border-zinc-600">

            <div className="mt-2 h-3 w-3 animate-bounce rounded-full bg-red-600" />

          </div>

        </div>

      </div>    </section>
  );
}