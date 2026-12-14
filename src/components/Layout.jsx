import { Outlet, useLocation } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollManager } from "@/components/ScrollManager";
import { useReveal } from "@/hooks/useReveal";

export function Layout() {
  const { pathname } = useLocation();
  useReveal(pathname);

  return (
    <>
      <a
        href="#main"
        className="bg-brand text-paper sr-only z-[60] px-4 py-3 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <ScrollManager />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
