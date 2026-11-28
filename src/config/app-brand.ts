/**
 * Identidade visual por aplicativo, usada pelo chrome global (Navbar e Footer).
 * O app é identificado pelo caminho da URL; rotas fora desta lista mantêm o
 * visual padrão da RangelOps. Para temar outro app, adicione uma entrada aqui.
 */
export type AppBrand = {
  slug: string;
  name: string;
  /** Ícone oficial do app, exibido no lugar do logo da RangelOps na Navbar. */
  icon: string;
  /** Classes do cabeçalho (fundo translúcido + variáveis do CTA). */
  headerClass: string;
  /** Classe de foco do ícone na Navbar. */
  focusRing: string;
  /** Classes do rodapé (contínuo com o bloco final da página do app). */
  footerClass: string;
};

const appBrands: readonly AppBrand[] = [
  {
    slug: "driveflow",
    name: "DriveFlow",
    icon: "/images/apps/driveflow/icon.png",
    // Azul-marinho translúcido e CTA laranja (tokens navy/flame)
    headerClass:
      "bg-navy-900/85 shadow-[0_8px_30px_-12px_rgba(3,10,24,0.7)] backdrop-blur-xl backdrop-saturate-150 supports-[backdrop-filter]:bg-navy-900/65 [--cta-bg-hover:var(--color-flame-400)] [--cta-bg:var(--color-flame-500)] [--cta-fg:var(--color-navy-950)]",
    focusRing: "focus-visible:ring-flame-300",
    // Mesmo azul-marinho do bloco final da página, para os dois lerem como uma superfície contínua
    footerClass: "border-t border-white/[0.07] bg-navy-950 pt-20 lg:pt-28",
  },
  {
    slug: "biliup",
    name: "BiliUp",
    icon: "/images/apps/biliup/icon.png",
    // Noite violeta translúcida e CTA violeta (tokens night/violet)
    headerClass:
      "bg-night-900/85 shadow-[0_8px_30px_-12px_rgba(10,3,30,0.75)] backdrop-blur-xl backdrop-saturate-150 supports-[backdrop-filter]:bg-night-900/65 [--cta-bg-hover:var(--color-violet-400)] [--cta-bg:var(--color-violet-500)] [--cta-fg:#fff]",
    focusRing: "focus-visible:ring-violet-300",
    footerClass: "border-t border-white/[0.07] bg-night-950 pt-20 lg:pt-28",
  },
  {
    slug: "sellerflow",
    name: "SellerFlow",
    icon: "/images/apps/sellerflow/icon.png",
    // Tinta quente translúcida e CTA vermelho (tokens sf-ink/sf-red)
    headerClass:
      "bg-sf-ink-900/85 shadow-[0_8px_30px_-12px_rgba(21,6,8,0.75)] backdrop-blur-xl backdrop-saturate-150 supports-[backdrop-filter]:bg-sf-ink-900/65 [--cta-bg-hover:var(--color-sf-red-400)] [--cta-bg:var(--color-sf-red-500)] [--cta-fg:#fff]",
    focusRing: "focus-visible:ring-sf-red-300",
    footerClass: "border-t border-white/[0.07] bg-sf-ink-950 pt-20 lg:pt-28",
  },
];

/** Retorna a marca do app aberto (landing ou páginas filhas), ou null. */
export function getAppBrand(pathname: string | null): AppBrand | null {
  if (!pathname) return null;
  return (
    appBrands.find(
      ({ slug }) =>
        pathname === `/aplicativos/${slug}` ||
        pathname.startsWith(`/aplicativos/${slug}/`)
    ) ?? null
  );
}
