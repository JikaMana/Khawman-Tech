import { Link } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { contact, navigation, site } from "@/config/site";
import { services } from "@/data/content";

const heading = "eyebrow text-paper/60";
const linkClass = "text-paper/90 transition-colors hover:text-paper";

export function Footer() {
  return (
    <footer className="on-dark bg-ink text-paper">
      <div className="wrap py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo tone="white" className="h-12 w-auto" />
            <p className="text-paper/70 mt-6 max-w-xs text-[0.9375rem]">
              {site.division} is the technology division of {site.name}.
              Remote-first, working with clients worldwide.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-2 md:col-start-6">
            <p className={heading}>Company</p>
            <ul className="mt-5 space-y-3">
              {navigation
                .filter((i) => i.to !== "/services")
                .map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              <li>
                <Link to="/careers" className={linkClass}>
                  Careers
                </Link>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className={heading}>Services</p>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services#${s.slug}`} className={linkClass}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 md:col-start-10 md:row-start-2 lg:col-span-3 lg:col-start-auto lg:row-start-auto">
            <p className={heading}>Get in touch</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className={`${linkClass} break-all`}
                >
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  WhatsApp {contact.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-line-inverse text-paper/60 mt-16 border-t pt-6 text-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <nav aria-label="Legal">
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                <li>
                  <Link to="/terms-and-conditions" className={linkClass}>
                    Terms and Conditions
                  </Link>
                </li>
                <li>
                  <Link to="/privacy-policy" className={linkClass}>
                    Privacy policy
                  </Link>
                </li>
                <li>
                  <Link to="/cookies-policy" className={linkClass}>
                    Cookies policy
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
