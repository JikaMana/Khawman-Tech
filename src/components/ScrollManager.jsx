import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Top of page on navigation, or the named section when the URL has a hash. */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    let tries = 0;
    let timer;
    const go = () => {
      const el = document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView({ behavior: "instant" });
      else if (tries++ < 10) timer = setTimeout(go, 50);
    };
    go();
    return () => clearTimeout(timer);
  }, [pathname, hash, key]);

  return null;
}
