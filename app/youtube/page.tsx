export default function YouTubePage() {
  return (
    <main className="min-h-screen bg-black text-white">

      <section className="mx-auto max-w-7xl px-6 py-20">

        <h1 className="text-5xl md:text-7xl font-black text-red-600">
          DALMAN GARAGE
        </h1>

        <p className="mt-6 max-w-3xl text-xl text-zinc-300">
          Här kommer alla filmer från renoveringen av Audi Coupé quattro 1987.
          När YouTube-kanalen är igång kommer de senaste videorna att visas
          automatiskt här.
        </p>

        <div className="mt-12 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 aspect-video flex items-center justify-center">

          <div className="text-center">

            <div className="text-7xl">▶</div>

            <h2 className="mt-6 text-3xl font-bold">
              Första videon kommer snart
            </h2>

            <p className="mt-4 text-zinc-400">
              Dalman Garage startar officiellt inom kort.
            </p>

          </div>

        </div>

        <div className="mt-16">

          <button className="rounded-xl bg-red-600 px-8 py-4 text-xl font-bold hover:bg-red-700 transition">
            Prenumerera på YouTube
          </button>

        </div>

      </section>

    </main>
  );
}