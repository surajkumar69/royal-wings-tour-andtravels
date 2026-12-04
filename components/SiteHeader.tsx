"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";

export function SiteHeader() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    "Hello Royal Wings Tour and Travels, I would like assistance with your visa, flight ticketing, or Dubai business setup services."
  );

  const openDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
      setIsOpen(true);
    }
  };

  const closeDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dialog.open) {
      dialog.close();
    }
    setIsOpen(false);
    openBtnRef.current?.focus();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => setIsOpen(false);
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-gold-500/25 bg-navy-900/95 backdrop-blur-md text-white shadow-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className="flex items-center gap-3 rounded-lg focus-visible:outline-gold-400"
          >
            <div className="shrink-0 rounded-lg bg-white p-1 shadow-sm ring-1 ring-gold-400/50">
              <img
                src={SITE_CONFIG.logo.src}
                alt={SITE_CONFIG.logo.alt}
                width={110}
                height={72}
                className="h-11 w-auto object-contain sm:h-12"
              />
            </div>
            <div className="hidden sm:block">
              <span className="block font-serif text-lg font-bold tracking-wide text-gold-300 leading-tight">
                {SITE_CONFIG.businessName}
              </span>
              <span className="block text-xs tracking-wider text-slate-300 uppercase">
                Dwarka, Delhi &bull; Global Consultancy
              </span>
            </div>
          </Link>

          <nav aria-label="Primary" className="flex items-center gap-2 lg:gap-6">
            <ul className="hidden lg:flex lg:items-center lg:gap-1">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center rounded-md px-3 py-2 text-sm font-medium text-slate-100 transition-colors hover:bg-navy-800 hover:text-gold-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex min-h-11 items-center gap-2 rounded-full bg-gold-gradient px-4 py-2 text-sm font-semibold text-navy-950 shadow-md transition hover:brightness-110"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>

            <button
              ref={openBtnRef}
              type="button"
              onClick={openDrawer}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Open navigation menu"
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg border border-gold-500/40 bg-navy-800 px-3 py-2 text-sm font-medium text-gold-300 transition hover:bg-navy-700 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">Menu</span>
            </button>
          </nav>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        className="mobile-drawer"
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeDrawer();
          }
        }}
      >
        <div className="mobile-drawer-panel ml-auto flex h-full w-[min(22rem,86dvw)] flex-col justify-between bg-navy-900 p-6 text-white shadow-2xl border-l border-gold-500/30 overflow-y-auto">
          <div>
            <div className="flex items-center justify-between border-b border-gold-500/20 pb-4">
              <div className="rounded-lg bg-white p-1 ring-1 ring-gold-400/50">
                <img
                  src={SITE_CONFIG.logo.src}
                  alt={SITE_CONFIG.businessName}
                  width={96}
                  height={62}
                  className="h-10 w-auto object-contain"
                />
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                autoFocus
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-gold-500/30 bg-navy-800 text-gold-300 hover:bg-navy-700"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="mt-6">
              <ul className="space-y-1">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeDrawer}
                      className="flex min-h-12 items-center rounded-lg px-4 text-base font-medium text-slate-100 transition hover:bg-navy-800 hover:text-gold-300"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="mt-8 border-t border-gold-500/20 pt-5 space-y-3">
            <p className="text-xs text-slate-300">{SITE_CONFIG.address.full}</p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeDrawer}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gold-gradient px-5 py-3 text-sm font-semibold text-navy-950 shadow-lg"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
