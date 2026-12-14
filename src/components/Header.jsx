import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { navigation, site } from "@/config/site";
import { services } from "@/data/content";

const linkClass = ({ isActive }) =>
  `text-[0.9375rem] font-medium transition-colors hover:text-brand ${isActive ? "text-brand" : "text-ink/75"}`;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);
  const { pathname, hash } = useLocation();

  // Close menus after navigating.
  useEffect(() => {
    setOpen(false);
    document.activeElement?.blur?.();
  }, [pathname, hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const plain = navigation.filter(
    (i) => i.to !== "/services" && i.to !== "/contact",
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 backdrop-blur transition-[border-color] duration-300 ${
        open ? "bg-paper" : "bg-paper/95"
      } ${scrolled || open ? "border-line border-b" : "border-b border-transparent"}`}
    >
      <div className="wrap flex h-16 items-center justify-between sm:h-20">
        <Link
          to="/"
          className="flex items-center gap-3"
          aria-label={`${site.name}, home`}
        >
          <Logo className="h-7 w-auto sm:h-8" />
          <span className="font-display text-[1.65rem] leading-none font-medium tracking-tight">
            {site.name}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          <div className="group relative">
            <NavLink
              to="/services"
              className={(s) =>
                `${linkClass(s)} inline-flex items-center gap-1 py-6`
              }
            >
              Services
              <ChevronDown
                size={15}
                aria-hidden="true"
                className="transition-transform duration-200 group-focus-within:rotate-180 group-hover:rotate-180"
              />
            </NavLink>
            <div className="invisible absolute top-full left-1/2 w-[42rem] -translate-x-1/2 translate-y-1 pt-0 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="border-line bg-paper grid grid-cols-2 gap-1 border p-3 shadow-[0_28px_60px_-28px_rgb(17_17_17/0.35)]">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services#${service.slug}`}
                    className="group/item hover:bg-mist focus-visible:bg-mist block p-4 transition-colors"
                  >
                    <span className="group-hover/item:text-brand block font-semibold transition-colors">
                      {service.title}
                    </span>
                    <span className="text-muted mt-1 line-clamp-2 block text-sm">
                      {service.text}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {plain.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn-primary !min-h-11 !px-5">
            Contact
          </Link>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="-mr-2 inline-flex size-11 items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="wrap h-[calc(100dvh-4rem)] overflow-y-auto pb-10 md:hidden"
        >
          <ul className="border-line border-t">
            {navigation.map((item) => (
              <li key={item.to} className="border-line border-b">
                <Link to={item.to} className="display block py-5 text-4xl">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
