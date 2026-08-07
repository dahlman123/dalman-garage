import Link from "next/link";
import {
  Car,
  ShoppingBag,
  Camera,
  Play,
  ArrowRight,
} from "lucide-react";

const cards = [
  {
    title: "Projekt",
    text: "Följ renoveringen steg för steg.",
    link: "/projekt",
    icon: Car,
  },
  {
    title: "YouTube",
    text: "Se alla avsnitt från garaget.",
    link: "/youtube",
    icon: Play,
  },
  {
    title: "Shop",
    text: "Kepsar, hoodies, t-shirts och stickers.",
    link: "/shop",
    icon: ShoppingBag,
  },
  {
    title: "Galleri",
    text: "Utforska bilder från hela bygget.",
    link: "/galleri",
    icon: Camera,
  },
];

export default function FeatureCards() {
  return (
    <section className="bg-black py-28">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-14 text-center">
          <p className="uppercase tracking-[0.45em] text-red-500">
            DALMAN GARAGE
          </p>

          <h2 className="mt-4 text-5xl font-black text-white">
            Utforska projektet
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-zinc-400">
            Allt du behöver för att följa renoveringen och Dalman Garage.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <Link
                key={card.title}
                href={card.link}
                className="group overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 p-8 transition-all duration-500 hover:-translate-y-3 hover:border-red-600 hover:shadow-[0_0_50px_rgba(220,38,38,0.25)]"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-600/15 transition group-hover:bg-red-600">

                  <Icon
                    size={34}
                    className="text-red-500 transition group-hover:text-white"
                  />

                </div>

                <h3 className="mt-10 text-3xl font-black text-white">
                  {card.title}
                </h3>

                <p className="mt-5 leading-7 text-zinc-400">
                  {card.text}
                </p>

                <div className="mt-10 flex items-center font-bold text-red-500">

                  Läs mer

                  <ArrowRight
                    size={20}
                    className="ml-3 transition group-hover:translate-x-2"
                  />

                </div>

              </Link>
            );
          })}

        </div>

      </div>
    </section>
  );
}