"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { CloseIcon, MenuIcon } from "./icons";
import Image from "next/image";
import { webApp } from "../lib/company";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="relative z-20 flex items-center justify-between px-6 py-3.5 sm:px-10 lg:px-[150px]">
      <Link href="/" className="shrink-0">
        <Image src="/figma/footer-logo.png" alt="LocalLoom" width={74} height={34} />
      </Link>

      <nav className="hidden items-center gap-4 xl:flex">
        {NAV_LINKS.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.label}
              href={link.href}
              className={`px-1.5 py-2 text-base font-bold transition-colors ${
                active
                  ? "border-b border-primary text-primary"
                  : "border-b border-transparent text-[#333333] hover:text-primary"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="hidden items-center gap-3 xl:flex">
        <a
          href={webApp.signIn}
          className="px-1.5 py-2 text-base font-bold text-[#333333] transition-colors hover:text-primary"
        >
          Log in
        </a>
        <Link
          href="/contact"
          className="rounded-full border border-primary px-3.5 py-3 text-base font-medium text-primary transition-colors hover:bg-primary/5"
        >
          Partner with us
        </Link>
        <a
          href={webApp.url}
          className="rounded-full bg-primary px-3.5 py-3 text-base font-medium text-white transition-opacity hover:opacity-90"
        >
          Open web app
        </a>
      </div>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        className="flex h-10 w-10 items-center justify-center rounded-full text-[#171717] xl:hidden"
      >
        {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
      </button>

      {open ? (
        <div className="absolute inset-x-0 top-full z-30 mx-4 flex flex-col gap-1 rounded-2xl border border-black/5 bg-white p-4 shadow-lg xl:hidden">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-base font-medium ${
                  active ? "bg-primary/10 text-primary" : "text-[#333333]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={webApp.url}
            className="mt-2 rounded-full bg-primary px-3.5 py-3 text-center text-base font-medium text-white"
          >
            Open web app
          </a>
          <a
            href={webApp.signIn}
            className="rounded-full border border-primary px-3.5 py-3 text-center text-base font-medium text-primary"
          >
            Log in
          </a>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="rounded-lg px-3 py-2.5 text-center text-base font-medium text-[#333333]"
          >
            Partner with us
          </Link>
        </div>
      ) : null}
    </header>
  );
}
