import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const products = [
  {
    name: "Classic T-Shirt",
    price: "249 SEK",
    slug: "classic-tshirt",
  },
  {
    name: "Premium Hoodie",
    price: "499 SEK",
    slug: "premium-hoodie",
  },
  {
    name: "Snapback Keps",
    price: "299 SEK",
    slug: "snapback-cap",
  },
  {
    name: "Sticker Pack",
    price: "79 SEK",
    slug: "stickers",
  },
];

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="pt-36 pb-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="text-center">
            <p className="uppercase tracking-[0.45em] text-red-500">
              DALMAN GARAGE
            </p>

            <h1 className="mt-5 text-6xl font-black">
              Shop
            </h1>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-zinc-400">
              Officiell Dalman Garage Collection.
            </p>
          </div>

          <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

            {products.map((product) => (
              <div
                key={product.slug}
                className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950"
              >

                <div className="flex h-80 items-center justify-center bg-zinc-900">

                  <div className="text-center">

                    <div className="rounded-2xl border-2 border-dashed border-zinc-700 px-10 py-14">

                      <p className="font-bold text-zinc-500">
                        PRODUKTBILD
                      </p>

                      <p className="mt-2 text-sm text-zinc-600">
                        Kommer snart
                      </p>

                    </div>

                  </div>

                </div>

                <div className="p-8">

                  <h2 className="text-2xl font-bold">
                    {product.name}
                  </h2>

                  <p className="mt-5 text-3xl font-black text-red-500">
                    {product.price}
                  </p>

                  <Link
                    href={`/shop/${product.slug}`}
                    className="mt-8 block rounded-xl border border-red-600 py-3 text-center font-bold transition hover:bg-red-600"
                  >
                    Visa produkt
                  </Link>

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}