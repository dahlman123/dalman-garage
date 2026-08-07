export default function ProjectStatus() {
  const progress = [
    { name: "Kaross", value: 60 },
    { name: "Motor", value: 25 },
    { name: "Interiör", value: 15 },
    { name: "Drivlina", value: 45 },
    { name: "Elektronik", value: 10 },
  ];

  return (
    <section className="bg-zinc-950 py-28">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">

          <p className="uppercase tracking-[0.4em] text-red-500">
            PROJEKTSTATUS
          </p>

          <h2 className="mt-4 text-5xl font-black text-white">
            Restaureringen
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
            Här kan du följa hur långt vi har kommit i renoveringen av
            vår Audi Coupé quattro 1987.
          </p>

        </div>

        <div className="grid gap-12 lg:grid-cols-2">

          {/* Vänster */}

          <div className="rounded-3xl border border-zinc-800 bg-black p-10">

            <p className="uppercase tracking-[0.35em] text-red-500">
              TOTALT
            </p>

            <h3 className="mt-5 text-7xl font-black text-white">
              35%
            </h3>

            <div className="mt-8 h-4 overflow-hidden rounded-full bg-zinc-800">

              <div className="h-full w-[35%] rounded-full bg-red-600"></div>

            </div>

            <p className="mt-8 text-zinc-400">
              Målet är att dokumentera hela resan från första skruven
              till färdig bil.
            </p>

          </div>

          {/* Höger */}

          <div className="rounded-3xl border border-zinc-800 bg-black p-10">

            {progress.map((item) => (
              <div key={item.name} className="mb-8">

                <div className="mb-2 flex justify-between">

                  <span className="font-bold text-white">
                    {item.name}
                  </span>

                  <span className="text-red-500">
                    {item.value}%
                  </span>

                </div>

                <div className="h-3 overflow-hidden rounded-full bg-zinc-800">

                  <div
                    className="h-full rounded-full bg-red-600 transition-all duration-700"
                    style={{ width: `${item.value}%` }}
                  />

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}