import Link from "next/link";

export default function Merch() {
  const products = [
    {
      name: "Classic T-Shirt",
      subtitle: "Dalman Garage Collection",
      price: "249 SEK",
    },
    {
      name: "Premium Hoodie",
      subtitle: "Dalman Garage Collection",
      price: "499 SEK",
    },
    {
      name: "Snapback Keps",
      subtitle: "Dalman Garage Collection",
      price: "299 SEK",
    },
    {
      name: "Sticker Pack",
      subtitle: "Dalman Garage Collection",
      price: "79 SEK",
    },
  ];

  return (
    <section className="bg-zinc-950 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">
          <p className="uppercase tracking-[0.4em] text-red-500">
            LIMITED FIRST DROP
          </p>

          <h2 className="mt-4 text-5xl font-black text-white">
            DALMAN GARAGE COLLECTION
          </h2>

          <p className="mt-6 text-lg text-zinc-400">
            För dig som vill bära Dalman Garage – både i och utanför garaget.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.name}
              className="overflow-hidden rounded-3xl border border-zinc-800 bg-black transition-all duration-300 hover:-translate-y-2 hover:border-red-600 hover:shadow-2xl"
            >
              <div className="flex h-72 items-center justify-center bg-zinc-900">
                <div className="text-center">

                  <div className="rounded-2xl border-2 border-dashed border-zinc-700 px-8 py-12">
                    <p className="font-semibold text-zinc-500">
                      PRODUKTBILD
                    </p>

                    <p className="mt-2 text-sm text-zinc-600">
                      Kommer snart
                    </p>
                  </div>

                </div>
              </div>

              <div className="p-8">

                <h3 className="text-2xl font-bold text-white">
                  {product.name}
                </h3>

                <p className="mt-2 text-zinc-400">
                  {product.subtitle}
                </p>

                <p className="mt-6 text-3xl font-black text-red-500">
                  {product.price}
                </p>

                <button className="mt-8 w-full rounded-xl border border-red-600 py-3 font-bold text-white transition hover:bg-red-600">
                  Förhandsvisa
                </button>

              </div>

            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <Link
            href="/shop"
            className="inline-block rounded-xl bg-red-600 px-10 py-5 text-xl font-bold text-white transition hover:bg-red-700"
          >
            Visa hela kollektionen
          </Link>
        </div>

      </div>
    </section>
  );
}