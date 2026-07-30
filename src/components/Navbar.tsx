import { AnimatePresence, motion } from "framer-motion";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { navItems } from "../data/site";

type Theme = "light" | "dark";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(() => {
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
      .matches
      ? "dark"
      : "light";

    if (window.matchMedia("(max-width: 767px)").matches) {
      return systemTheme;
    }

    const savedTheme = window.localStorage.getItem("theme");

    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }

    return systemTheme;
  });
  const headerNavItems = navItems.filter((item) => item.path !== "/");

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm lowercase transition-colors ${
      isActive
        ? "text-app-text"
        : "text-app-muted hover:text-app-text"
    }`;

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const colorSchemeQuery = window.matchMedia(
      "(prefers-color-scheme: dark)",
    );

    const syncTheme = () => {
      const systemTheme = colorSchemeQuery.matches ? "dark" : "light";

      if (mobileQuery.matches) {
        setTheme(systemTheme);
        return;
      }

      const savedTheme = window.localStorage.getItem("theme");
      setTheme(
        savedTheme === "light" || savedTheme === "dark"
          ? savedTheme
          : systemTheme,
      );
    };

    mobileQuery.addEventListener("change", syncTheme);
    colorSchemeQuery.addEventListener("change", syncTheme);

    return () => {
      mobileQuery.removeEventListener("change", syncTheme);
      colorSchemeQuery.removeEventListener("change", syncTheme);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;

    root.classList.toggle("dark", theme === "dark");

    const backgroundColor = getComputedStyle(root)
      .getPropertyValue("--app-bg")
      .trim();

    root.style.backgroundColor = backgroundColor;
    document.body.style.backgroundColor = backgroundColor;

    const themeColorMeta = document.createElement("meta");
    themeColorMeta.name = "theme-color";
    themeColorMeta.content = backgroundColor;

    const currentThemeColorMeta =
      document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');

    if (currentThemeColorMeta) {
      currentThemeColorMeta.replaceWith(themeColorMeta);
    } else {
      document.head.append(themeColorMeta);
    }

    if (!window.matchMedia("(max-width: 767px)").matches) {
      window.localStorage.setItem("theme", theme);
    }
  }, [theme]);

  return (
    <header className="site-header sticky top-0 z-40 border-b border-app-border bg-app-bg/90 px-5 py-4 backdrop-blur-xl sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center"
          aria-label="Go to home"
        >
          <span className="text-sm font-medium text-app-text">
            yurii slyvinskyi
          </span>
        </Link>

        <nav className="hidden -translate-x-6 items-center gap-6 md:flex lg:-translate-x-10">
          {headerNavItems.map((item) => (
            <NavLink key={item.path} to={item.path} className={linkClass}>
              {item.label.toLowerCase()}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Toggle theme"
            className="hidden text-sm lowercase text-app-muted transition-colors hover:text-app-text md:block"
            onClick={() =>
              setTheme((currentTheme) =>
                currentTheme === "light" ? "dark" : "light",
              )
            }
          >
            {theme}
          </button>
          <button
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            className="flex size-8 items-center justify-center text-app-muted transition-colors hover:text-app-text md:hidden"
            onClick={() => setOpen((value) => !value)}
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mx-auto mt-3 flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 md:hidden"
          >
            {headerNavItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {item.label.toLowerCase()}
              </NavLink>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
