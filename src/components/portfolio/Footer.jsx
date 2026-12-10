/* eslint react/prop-types: off */
import { ArrowUp, Heart } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { profile } from "../../data/portfolioData";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const Footer = ({ onOpenResume }) => (
  <footer className="relative border-t border-[#DCECF5] bg-[#F4FAFF] py-10">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <a
            href="#home"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#32BDE0] text-lg font-bold text-white shadow-cyan"
            aria-label="Back to top"
          >
            T
          </a>
          <div>
            <p className="text-sm font-bold text-[#172B3A]">{profile.fullName}</p>
            <p className="text-xs text-[#647B8B]">
              {profile.role} · {profile.location}
            </p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#647B8B]" aria-label="Footer navigation">
          {footerLinks.map((link) => (
            <a key={link.label} href={link.href} className="transition hover:text-[#147DA5]">
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenResume}
            className="font-semibold text-[#32BDE0] transition hover:text-[#147DA5]"
          >
            Resume
          </button>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCECF5] bg-white text-[#172B3A] transition hover:border-[#32BDE0] hover:text-[#147DA5]"
          >
            <FaGithub size={15} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCECF5] bg-white text-[#147DA5] transition hover:border-[#32BDE0]"
          >
            <FaLinkedin size={15} />
          </a>
          <a
            href={profile.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCECF5] bg-white text-[#32BDE0] transition hover:border-[#32BDE0] hover:text-[#147DA5]"
          >
            <FaInstagram size={15} />
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-[#32BDE0] text-white shadow-cyan transition hover:bg-[#147DA5]"
          >
            <ArrowUp size={15} />
          </a>
        </div>
      </div>

      <div className="mt-8 flex flex-col justify-between gap-2 border-t border-[#DCECF5] pt-5 text-xs text-[#647B8B] sm:flex-row">
        <span>© {new Date().getFullYear()} {profile.fullName}. All rights reserved.</span>
        <span className="inline-flex items-center gap-1.5">
          Built with <Heart size={12} className="text-[#32BDE0]" /> React.js, Three.js &amp; Tailwind CSS.
        </span>
      </div>
    </div>
  </footer>
);

export default Footer;
