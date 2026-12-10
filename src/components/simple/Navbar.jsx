import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["home", "Home"],
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["contact", "Contact"],
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-20 border-b border-[rgba(23,25,29,0.08)] bg-white/[0.96]">
      <div className="mx-auto flex min-h-[68px] w-[min(1120px,calc(100%-48px))] items-center gap-[30px] max-[900px]:w-[calc(100%-44px)] max-[900px]:gap-5 max-[700px]:min-h-[66px] max-[700px]:w-[calc(100%-36px)] max-[700px]:gap-[14px]">
        <a
          className="flex-none font-serif text-[19px] font-bold italic tracking-[-0.045em] text-[#10184f]"
          href="#home"
          onClick={closeMenu}
        >
          U Thirumalarao<span className="text-[#ef315e]">.</span>
        </a>
        <nav
          className={`ml-auto flex items-center justify-center gap-[clamp(20px,3vw,42px)] max-[700px]:absolute max-[700px]:left-0 max-[700px]:right-0 max-[700px]:top-[66px] max-[700px]:flex-col max-[700px]:items-stretch max-[700px]:gap-0 max-[700px]:border-b max-[700px]:border-portfolio-line max-[700px]:bg-white max-[700px]:px-5 max-[700px]:pb-4 max-[700px]:pt-2 ${menuOpen ? "max-[700px]:flex" : "max-[700px]:hidden"}`}
          id="site-navigation"
          aria-label="Main navigation"
        >
          {links.map(([id, label]) => (
            <a
              className="text-[13px] font-semibold text-portfolio-ink transition-colors duration-150 hover:text-[#ed315d] max-[700px]:border-b max-[700px]:border-[rgba(23,25,29,0.08)] max-[700px]:py-[11px]"
              key={id}
              href={`#${id}`}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
        </nav>
        <button
          className="hidden h-[38px] w-[38px] place-items-center rounded-full border border-portfolio-line bg-transparent text-portfolio-ink max-[700px]:ml-auto max-[700px]:grid"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
