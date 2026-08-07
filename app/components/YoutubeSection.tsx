import Link from "next/link";

export default function YoutubeSection() {
  return (
    <section className="bg-black py-28">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">

          <p className="uppercase tracking-[0.4em] text-red-500">
            DALMAN GARAGE TV
          </p>

          <h2 className="mt-4 text-5xl font-black text-white">
            Senaste videon
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-zinc-400">
            Följ renoveringen av vår Audi Coupé quattro från 1987 direkt på YouTube.
          </p>

        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* YouTube-video */}
          <div className="overflow-hidden rounded-3xl border border-zinc-800 shadow-2xl">

            <iframe
              className="h-[600px] w-full"
              src="https://www.youtube.com/embed/FgU7Grp1nYw"
              title="Dalman Garage"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />

          </div>

          {/* Information */}
          <div>

            <p className="uppercase tracking-[0.35em] text-red-500">
              FÖRSTA VIDEON
            </p>

            <h3 className="mt-4 text-5xl font-black text-white">
              Dalman Garage
            </h3>

            <p className="mt-8 text-lg leading-8 text-zinc-400">
              Här börjar resan. Följ renoveringen steg för steg,
              från första skruven till en färdig Audi Coupé quattro.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6">

              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-center">

                <p className="text-4xl font-black text-red-500">
                  1
                </p>

                <p className="mt-2 text-zinc-400">
                  Video
                </p>

              </div>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-center">

                <p className="text-4xl font-black text-red-500">
                  🚗
                </p>

                <p className="mt-2 text-zinc-400">
                  Audi Coupé
                </p>

              </div>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-center">

                <p className="text-4xl font-black text-red-500">
                  1987
                </p>

                <p className="mt-2 text-zinc-400">
                  Modellår
                </p>

              </div>

            </div>

            <div className="mt-12 flex flex-wrap gap-4">

              <a
                href="https://www.youtube.com/@DalmanGarage"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-red-600 px-8 py-4 font-bold text-white transition hover:bg-red-700"
              >
                Prenumerera
              </a>

              <Link
                href="/youtube"
                className="rounded-xl border border-zinc-700 px-8 py-4 font-bold text-white transition hover:border-red-600"
              >
                Fler videor
              </Link>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}