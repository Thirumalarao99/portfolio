import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const updateScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
        setScrolled(window.scrollY > 24);
      });
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress / 100})` }} />
      <div className="nav-inner">
        <a className="nav-brand" href="#home" onClick={closeMenu} aria-label="Thirumalarao, home">
          <span className="brand-symbol">T<span>.</span></span>
          <span className="brand-wordmark">THIRUMALARAO<span> / DEV</span></span>
        </a>

        <nav className={`nav-links${isOpen ? " is-open" : ""}`} id="main-navigation" aria-label="Main navigation">
          {navLinks.map((item) => (
            <a href={item.href} key={item.name} onClick={closeMenu}>{item.name}</a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="nav-resume" href="/Thiru-resume.pdf" target="_blank" rel="noopener noreferrer">
            Resume <ArrowUpRight size={13} />
          </a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={13} /></a>
        </div>

        <button
          className="nav-toggle"
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="main-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
