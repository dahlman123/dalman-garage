import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-black">
      <div className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid gap-12 md:grid-cols-4">

          {/* Logga */}

          <div>

            <h2 className="text-3xl font-black text-white">
              DALMAN
              <span className="text-red-600"> GARAGE</span>
            </h2>

            <p className="mt-6 leading-7 text-zinc-400">
              En komplett dokumentation av renoveringen
              av en Audi Coupé quattro från 1987.
            </p>

          </div>

          {/* Navigation */}

          <div>

            <h3 className="mb-6 font-bold uppercase tracking-widest text-red-500">
              Navigation
            </h3>

            <div className="space-y-3">

              <Link href="/" className="block hover:text-red-500">
                Hem
              </Link>

              <Link href="/projekt" className="block hover:text-red-500">
                Projekt
              </Link>

              <Link href="/galleri" className="block hover:text-red-500">
                Galleri
              </Link>

              <Link href="/shop" className="block hover:text-red-500">
                Shop
              </Link>

            </div>

          </div>

          {/* Socialt */}

          <div>

            <h3 className="mb-6 font-bold uppercase tracking-widest text-red-500">
              Följ oss
            </h3>

            <div className="space-y-3">

              <Link href="/youtube" className="block hover:text-red-500">
                YouTube
              </Link>

              <Link href="#" className="block hover:text-red-500">
                Instagram
              </Link>

              <Link href="#" className="block hover:text-red-500">
                Facebook
              </Link>

            </div>

          </div>

          {/* Kontakt */}

          <div>

            <h3 className="mb-6 font-bold uppercase tracking-widest text-red-500">
              Kontakt
            </h3>

            <p className="text-zinc-400">
              Dalman Garage
            </p>

            <p className="mt-2 text-zinc-400">
              Sverige
            </p>

            <p className="mt-6 text-zinc-500">
              Kontaktformulär kommer snart.
            </p>

          </div>

        </div>

        <div className="mt-16 border-t border-zinc-800 pt-8 text-center text-sm text-zinc-500">

          © {new Date().getFullYear()} Dalman Garage.
          Alla rättigheter förbehållna.

        </div>

      </div>
    </footer>
  );
}