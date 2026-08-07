import Image from "next/image";

export default function GalleriPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="mx-auto max-w-7xl px-6 py-20">
        <h1 className="text-5xl md:text-7xl font-black text-red-600">
          Galleri
        </h1>

        <p className="mt-6 max-w-3xl text-xl text-zinc-300">
          Följ renoveringen av Audi Coupé quattro 1987 i bilder.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-3">

          <div className="overflow-hidden rounded-2xl border border-zinc-800">
            <Image
              src="/images/gallery1.jpg"
              alt="Audi bild 1"
              width={800}
              height={600}
              className="h-80 w-full object-cover transition duration-500 hover:scale-110"
            />
          </div>

          <div className="overflow-hidden rounded-2xl border border-zinc-800">
            <Image
              src="/images/gallery2.jpg"
              alt="Audi bild 2"
              width={800}
              height={600}
              className="h-80 w-full object-cover transition duration-500 hover:scale-110"
            />
          </div>

          <div className="overflow-hidden rounded-2xl border border-zinc-800">
            <Image
              src="/images/gallery3.jpg"
              alt="Audi bild 3"
              width={800}
              height={600}
              className="h-80 w-full object-cover transition duration-500 hover:scale-110"
            />
          </div>

        </div>
      </section>
    </main>
  );
}