import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <section className="bg-black py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-2">

        {/* Bild */}

        <div className="relative">

          <div className="absolute -inset-4 rounded-3xl bg-red-600/20 blur-3xl"></div>

          <div className="relative overflow-hidden rounded-3xl border border-zinc-800">

            <Image
              src="/images/audi.jpg"
              alt="Audi Coupé quattro"
              width={900}
              height={700}
              className="h-full w-full object-cover transition duration-700 hover:scale-105"
            />

          </div>

        </div>

        {/* Text */}

        <div>

          <p className="uppercase tracking-[0.45em] text-red-500">
            VÅR HISTORIA
          </p>

          <h2 className="mt-5 text-5xl font-black text-white">
            Dalman Garage
          </h2>

          <p className="mt-8 text-lg leading-8 text-zinc-400">
            Allt började med en dröm om att rädda en ovanlig
            Audi Coupé quattro från 1987.
            Inte genom en snabb renovering,
            utan genom att dokumentera varje steg,
            varje motgång och varje framgång.
          </p>

          <p className="mt-6 text-lg leading-8 text-zinc-400">
            På Dalman Garage får du följa hela resan.
            Från första skruven till den dagen bilen
            rullar ut ur garaget igen.
          </p>

          {/* Fakta */}

          <div className="mt-12 grid gap-5">

            <div className="flex items-center gap-4 rounded-2xl border border-zinc-800 bg-zinc-950 p-5">

              <span className="text-3xl">🚗</span>

              <div>

                <h3 className="font-bold text-white">
                  Audi Coupé quattro
                </h3>

                <p className="text-zinc-400">
                  Modellår 1987
                </p>

              </div>

            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-zinc-800 bg-zinc-950 p-5">

              <span className="text-3xl">🎥</span>

              <div>

                <h3 className="font-bold text-white">
                  YouTube-serie
                </h3>

                <p className="text-zinc-400">
                  Hela projektet filmas
                </p>

              </div>

            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-zinc-800 bg-zinc-950 p-5">

              <span className="text-3xl">🛠️</span>

              <div>

                <h3 className="font-bold text-white">
                  Fullständig renovering
                </h3>

                <p className="text-zinc-400">
                  Inget lämnas åt slumpen
                </p>

              </div>

            </div>

          </div>

          <Link
            href="/projekt"
            className="mt-12 inline-block rounded-xl bg-red-600 px-8 py-4 font-bold transition hover:bg-red-700"
          >
            Läs hela projektet →
          </Link>

        </div>

      </div>
    </section>
  );
}