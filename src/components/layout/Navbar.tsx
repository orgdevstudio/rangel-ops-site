"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { getAppBrand } from "@/config/app-brand";
import { Container, Logo, Button } from "@/components/ui";
import { cn } from "@/lib/utils";

const LIGHT_ROUTES = ["/", "/sobre", "/aplicativos", "/contato", "/legal/termos", "/legal/privacidade"];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const appBrand = getAppBrand(pathname);
  // Páginas institucionais (home, sobre, aplicativos, contato): barra clara e neutra.
  // Páginas de app e legais mantêm o visual escuro ou o tema do app.
  const isHome = pathname !== null && LIGHT_ROUTES.includes(pathname);

  return (
    <header
      data-app={appBrand?.slug}
      className={cn(
        "sticky top-0 z-50 w-full border-b",
        isHome ? "border-ink/[0.07]" : "border-white/10",
        isHome
          ? "bg-white backdrop-blur-xl [--cta-bg-hover:var(--color-navy-700)] [--cta-bg:var(--color-ink)] [--cta-fg:#fff]"
          : appBrand
          ? appBrand.headerClass
          : "bg-[#050B14]/95 backdrop-blur supports-[backdrop-filter]:bg-[#050B14]/80"
      )}
    >
      <Container size="xl">
        <nav className="flex h-16 items-center justify-between lg:h-20">
          {/* Logo */}
          {appBrand ? (
            <Link
              href="/"
              aria-label={`${appBrand.name} — ${siteConfig.brand.name}, página inicial`}
              className={cn(
                "flex items-center rounded-xl transition-transform duration-200 ease-out hover:scale-[1.04] focus:outline-none focus-visible:ring-2",
                appBrand.focusRing
              )}
            >
              <Image
                src={appBrand.icon}
                alt={`Ícone do ${appBrand.name}`}
                width={48}
                height={48}
                priority
                className="h-10 w-10 rounded-[11px] shadow-[0_4px_14px_-2px_rgba(0,0,0,0.5)] ring-1 ring-white/20 lg:h-11 lg:w-11"
              />
            </Link>
          ) : (
            <Logo href="/" priority imageClassName={cn("h-12 w-auto lg:h-14 hover:opacity-90 transition-opacity", isHome && "drop-shadow-none")} />
          )}

          {/* Desktop navigation */}
          <div className="hidden items-center gap-8 md:flex">
            {siteConfig.nav.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors duration-200 ease-out",
                  isHome ? "hover:text-ink" : "hover:text-white",
                  pathname === link.href
                    ? isHome
                      ? "text-ink"
                      : "text-white"
                    : isHome
                    ? "text-slate-500"
                    : "text-[#94a3b8]"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA + Mobile menu button */}
          <div className="flex items-center gap-4">
            <Link href="/contato" className="hidden sm:block">
              <Button size="sm">
                Falar com especialista
              </Button>
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                "inline-flex items-center justify-center rounded-lg p-2 transition-colors duration-200 ease-out md:hidden",
                isHome
                  ? "text-slate-600 hover:bg-ink/5 hover:text-ink"
                  : "text-[#94a3b8] hover:bg-white/10 hover:text-white"
              )}
              aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isOpen}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {isOpen && (
          <div
            className={cn(
              "border-t",
              isHome ? "border-ink/[0.07]" : "border-white/10",
              "py-4 md:hidden"
            )}
          >
            <div className="flex flex-col gap-2">
              {siteConfig.nav.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "rounded-lg px-4 py-3 text-sm font-medium transition-colors duration-200 ease-out",
                    isHome ? "hover:bg-ink/5 hover:text-ink" : "hover:bg-white/5 hover:text-white",
                    pathname === link.href
                      ? isHome
                        ? "text-ink"
                        : "text-white"
                      : isHome
                      ? "text-slate-500"
                      : "text-[#94a3b8]"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contato"
                onClick={() => setIsOpen(false)}
                className="mt-2"
              >
                <Button size="sm" className="w-full">
                  Falar com especialista
                </Button>
              </Link>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}
