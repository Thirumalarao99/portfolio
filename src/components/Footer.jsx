import { ArrowUp, Heart } from "lucide-react";
import { FaGithub, FaInstagram } from "react-icons/fa";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => (
  <footer className="site-footer">
    <div className="section-wrap">
      <div className="footer-top">
        <a className="footer-brand" href="#home" aria-label="Back to home">T<span>.</span></a>
        <div className="footer-signoff"><b>Uppala Thirumalarao</b><span>Frontend developer · Andhra Pradesh, India</span></div>
        <nav className="footer-links" aria-label="Footer navigation">
          {links.map((link) => <a href={link.href} key={link.label}>{link.label}</a>)}
        </nav>
        <div className="footer-socials">
          <a href="https://github.com/Thirumalarao99" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href="https://instagram.com/thiru.goud30" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
        </div>
        <a className="back-top" href="#home" aria-label="Back to top"><ArrowUp size={16} /></a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Uppala Thirumalarao. All rights reserved.</span>
        <span>Made with <Heart size={12} /> and React.</span>
      </div>
    </div>
  </footer>
);

export default Footer;
