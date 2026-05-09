import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

interface NavItem {
  id: string;
  label: string;
}

interface NavBarProps {
  items: NavItem[];
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function NavBar({ items, activeSection, onNavigate }: NavBarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 py-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-full border border-cornsilk/20 bg-regal/85 px-4 py-3 shadow-soft backdrop-blur-md">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="group inline-flex items-center gap-3 rounded-full border border-cornsilk/20 bg-cornsilk/10 px-4 py-2 text-left transition hover:border-gold/60 hover:bg-cornsilk/15"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-gold to-sandy font-display text-sm font-bold text-regal shadow-soft">
              SK
            </span>
            <span>
              <span className="block text-sm font-semibold text-cornsilk">Suman Khatiwada</span>
              <span className="block text-xs uppercase tracking-[0.25em] text-cornsilk/70">
                Full Stack Developer
              </span>
            </span>
          </button>

          <nav className="hidden items-center gap-2 md:flex">
            {items.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-tomato text-cornsilk shadow-soft"
                      : "text-cornsilk/85 hover:bg-cornsilk/12 hover:text-cornsilk"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setIsMenuOpen((current) => !current)}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-cornsilk/20 bg-cornsilk/10 text-cornsilk transition hover:border-gold/60 hover:text-gold md:hidden"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {isMenuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen ? (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-hidden md:hidden"
            >
              <div className="mt-4 grid gap-2 border-t border-cornsilk/20 pt-4">
                {items.map((item) => {
                  const isActive = activeSection === item.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onNavigate(item.id);
                        setIsMenuOpen(false);
                      }}
                      className={`rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${
                        isActive
                          ? "bg-tomato text-cornsilk shadow-soft"
                          : "bg-cornsilk/10 text-cornsilk/85 hover:bg-cornsilk/15 hover:text-cornsilk"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
