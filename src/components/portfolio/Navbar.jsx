/* eslint react/prop-types: off */
import { useEffect, useState } from "react";
import {
  Box,
  FileText,
  LampDesk,
  Menu,
  Monitor,
  MonitorOff,
  X,
} from "lucide-react";

const navItems = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Contact", href: "#contact", id: "contact" },
];

const Navbar = ({
  activeSection,
  scrollProgress,
  lampOn,
  onToggleLamp,
  monitorOn,
  onToggleMonitor,
  use3D,
  webglAvailable,
  onToggle3D,
  onOpenResume,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="fixed top-2.5 left-0 right-0 z-50 px-3 sm:top-3 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Floating Pill-Shaped Translucent Navigation */}
        <div className="relative flex h-12 items-center justify-between gap-2 rounded-full border border-[#DCECF5] bg-white/85 px-3 shadow-glass backdrop-blur-xl sm:h-14 sm:gap-3 sm:px-5">
          {/* Brand */}
          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            className="flex min-w-0 items-center gap-2 focus:outline-none sm:gap-2.5"
            aria-label="U Thirumalarao home"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#32BDE0] text-sm font-bold text-white shadow-sm">
              T
            </span>
            <span className="truncate text-xs font-bold tracking-tight text-[#172B3A]">
              U Thirumalarao
            </span>
          </a>

          {/* Desktop Pill Nav Links */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-[#EAF6FF] text-[#147DA5]"
                      : "text-[#647B8B] hover:bg-[#F4FAFF] hover:text-[#172B3A]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-1/2 h-1 w-4 -translate-x-1/2 rounded-full bg-[#32BDE0]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Controls & Resume */}
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleLamp}
              title={lampOn ? "Turn desk lamp OFF" : "Turn desk lamp ON"}
              aria-pressed={lampOn}
              className={`hidden items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-medium transition sm:inline-flex ${
                lampOn
                  ? "border-[#CDEEFF] bg-[#EAF6FF] text-[#147DA5]"
                  : "border-[#DCECF5] bg-white text-[#647B8B] hover:text-[#172B3A]"
              }`}
            >
              <LampDesk size={14} className={lampOn ? "text-[#32BDE0]" : ""} />
              <span className="hidden md:inline">{lampOn ? "Lamp On" : "Lamp Off"}</span>
            </button>

            <button
              type="button"
              onClick={onToggleMonitor}
              title={monitorOn ? "Sleep monitor" : "Wake monitor"}
              aria-pressed={monitorOn}
              className={`hidden items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-medium transition sm:inline-flex ${
                monitorOn
                  ? "border-[#CDEEFF] bg-[#EAF6FF] text-[#147DA5]"
                  : "border-[#DCECF5] bg-white text-[#647B8B] hover:text-[#172B3A]"
              }`}
            >
              {monitorOn ? (
                <Monitor size={14} className="text-[#32BDE0]" />
              ) : (
                <MonitorOff size={14} />
              )}
              <span className="hidden xl:inline">{monitorOn ? "Monitor" : "Sleep"}</span>
            </button>

            {webglAvailable && (
              <button
                type="button"
                onClick={onToggle3D}
                title={use3D ? "Switch to lightweight 2D layout" : "Enable 3D workspace"}
                className="hidden items-center gap-1 rounded-full border border-[#DCECF5] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#172B3A] transition hover:border-[#32BDE0] sm:inline-flex"
              >
                <Box size={13} className="text-[#32BDE0]" />
                <span>{use3D ? "3D" : "2D"}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#32BDE0] px-3 py-1.5 text-xs font-semibold text-white shadow-cyan transition hover:bg-[#147DA5] sm:px-3.5"
            >
              <FileText size={13} />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DCECF5] bg-[#F4FAFF] text-[#172B3A] lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>

          {/* Scroll Progress Strip */}
          <div className="pointer-events-none absolute right-6 bottom-0 left-6 h-[2px] overflow-hidden rounded-full">
            <div
              className="h-full origin-left bg-[#32BDE0] transition-transform duration-150"
              style={{ transform: `scaleX(${scrollProgress})` }}
            />
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="mt-2 rounded-3xl border border-[#DCECF5] bg-white/95 p-4 shadow-glass backdrop-blur-xl lg:hidden">
            <nav className="grid grid-cols-2 gap-2" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-2xl border px-3 py-2.5 text-sm font-semibold ${
                    activeSection === item.id
                      ? "border-[#32BDE0] bg-[#EAF6FF] text-[#147DA5]"
                      : "border-[#DCECF5] bg-[#F4FAFF] text-[#647B8B]"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Mobile Scene Controls */}
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#DCECF5] pt-3">
              <button
                type="button"
                onClick={onToggleLamp}
                className={`flex items-center justify-center gap-1.5 rounded-2xl border py-2 text-xs font-semibold ${
                  lampOn
                    ? "border-[#32BDE0] bg-[#EAF6FF] text-[#147DA5]"
                    : "border-[#DCECF5] bg-[#F4FAFF] text-[#647B8B]"
                }`}
              >
                <LampDesk size={14} className="text-[#32BDE0]" />
                Lamp: {lampOn ? "ON" : "OFF"}
              </button>

              <button
                type="button"
                onClick={onToggleMonitor}
                className={`flex items-center justify-center gap-1.5 rounded-2xl border py-2 text-xs font-semibold ${
                  monitorOn
                    ? "border-[#32BDE0] bg-[#EAF6FF] text-[#147DA5]"
                    : "border-[#DCECF5] bg-[#F4FAFF] text-[#647B8B]"
                }`}
              >
                <Monitor size={14} className="text-[#32BDE0]" />
                Screen: {monitorOn ? "ON" : "OFF"}
              </button>
            </div>

            {webglAvailable && (
              <button
                type="button"
                onClick={() => {
                  onToggle3D();
                  setMenuOpen(false);
                }}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl border border-[#DCECF5] bg-[#F4FAFF] py-2 text-xs font-semibold text-[#172B3A]"
              >
                <Box size={14} className="text-[#32BDE0]" />
                {use3D ? "Switch to Lightweight 2D Layout" : "Switch to 3D Workspace"}
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
