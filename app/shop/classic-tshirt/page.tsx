import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function ClassicTShirtPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-24">

        <Link
          href="/shop"
          className="text-red-500 hover:text-red-400"
        >
          ← Tillbaka till shoppen
        </Link>

        <div className="mt-12 grid gap-16 lg:grid-cols-2">

          {/* Produktbild */}
          <div className="flex h-[650px] items-center justify-center rounded-3xl border border-zinc-800 bg-zinc-900">

            <div className="text-center">

              <p className="text-xl font-bold text-zinc-500">
                PRODUKTBILD
              </p>

              <p className="mt-2 text-zinc-600">
                Kommer snart
              </p>

            </div>

          </div>

          {/* Information */}
          <div>

            <p className="uppercase tracking-[0.4em] text-red-500">
              DALMAN GARAGE COLLECTION
            </p>

            <h1 className="mt-4 text-6xl font-black">
              Classic T-Shirt
            </h1>

            <p className="mt-8 text-4xl font-black text-red-500">
              249 SEK
            </p>

            <p className="mt-8 text-lg leading-8 text-zinc-400">
              Den officiella Dalman Garage T-shirten.
              Tillverkad för dig som vill följa projektet
              och bära Dalman Garage både i och utanför garaget.
            </p>

            <div className="mt-12">
              <h2 className="mb-4 text-xl font-bold">
                Storlek
              </h2>

              <div className="flex flex-wrap gap-3">

                {["S", "M", "L", "XL", "XXL"].map((size) => (
                  <button
                    key={size}
                    className="rounded-xl border border-zinc-700 px-6 py-3 transition hover:border-red-600"
                  >
                    {size}
                  </button>
                ))}

              </div>
            </div>

            <div className="mt-12 rounded-2xl border border-zinc-800 bg-zinc-900 p-6">

              <p className="font-bold text-green-500">
                ✔ Kommer snart
              </p>

              <p className="mt-2 text-zinc-400">
                Första kollektionen är under produktion.
              </p>

            </div>

            <button className="mt-12 w-full rounded-2xl bg-red-600 py-5 text-xl font-bold transition hover:bg-red-700">
              Köp kommer snart
            </button>

          </div>

        </div>

      </section>

      <Footer />
    </main>
  );
}