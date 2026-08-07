"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-zinc-800 bg-black/90 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-24 max-w-7xl items-center justify-between px-8">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-4"
        >
          <img
            src="/images/hero/logo.png"
            alt="Dalman Garage"
            className="h-14 w-auto"
          />

          <div>

            <p className="text-2xl font-black tracking-wider text-white">
              DALMAN
            </p>

            <p className="-mt-1 text-sm tracking-[0.45em] text-red-500">
              GARAGE
            </p>

          </div>

        </Link>

        {/* Meny */}

        <ul className="hidden items-center gap-10 text-sm font-bold uppercase tracking-[0.18em] md:flex">

          <li>
            <Link
              href="/"
              className="transition hover:text-red-500"
            >
              Hem
            </Link>
          </li>

          <li>
            <Link
              href="/projekt"
              className="transition hover:text-red-500"
            >
              Projekt
            </Link>
          </li>

          <li>
            <Link
              href="/galleri"
              className="transition hover:text-red-500"
            >
              Galleri
            </Link>
          </li>

          <li>
            <Link
              href="/youtube"
              className="transition hover:text-red-500"
            >
              YouTube
            </Link>
          </li>

          <li>
            <Link
              href="/shop"
              className="transition hover:text-red-500"
            >
              Shop
            </Link>
          </li>

          <li>
            <Link
              href="/kontakt"
              className="transition hover:text-red-500"
            >
              Kontakt
            </Link>
          </li>

        </ul>

        {/* YouTube knapp */}

        <Link
          href="/youtube"
          className="hidden rounded-xl border border-red-600 bg-red-600 px-6 py-3 font-bold transition hover:scale-105 hover:bg-red-700 md:block"
        >
          ▶ Följ på YouTube
        </Link>

      </nav>
    </header>
  );
}