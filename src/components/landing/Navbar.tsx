import { useState, useEffect } from "react";
import { Instagram } from "lucide-react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass shadow-lg shadow-background/50"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#" className="text-lg font-bold tracking-tight text-foreground transition-colors hover:text-primary">
          Lucas Rosa
        </a>
        <a
          href="https://instagram.com/lucasrosa"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2 text-sm text-dim transition-all duration-300 hover:text-primary"
        >
          <Instagram className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
          <span className="hidden sm:inline">@lucasrosa</span>
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
