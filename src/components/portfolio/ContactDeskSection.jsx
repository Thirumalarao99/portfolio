/* eslint react/prop-types: off */
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  GripHorizontal,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
} from "lucide-react";
import { useRef, useState } from "react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { profile } from "../../data/portfolioData";

const initialForm = { name: "", email: "", subject: "", message: "" };

const ContactDeskSection = ({ isMobile }) => {
  const deskBoundsRef = useRef(null);
  const nameInputRef = useRef(null);
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [deskResetKey, setDeskResetKey] = useState(0);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const focusContactForm = () => {
    nameInputRef.current?.focus();
    nameInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status === "error") setStatus("idle");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: profile.web3formsKey,
          ...formData,
        }),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        setStatus("error");
        setErrorMessage(
          result.message ||
            "Message could not be sent. Please try again or email me directly.",
        );
        return;
      }

      setStatus("success");
      setFormData(initialForm);
    } catch {
      setStatus("error");
      setErrorMessage(
        "Could not connect to the message service. Please try again or email me directly.",
      );
    }
  };

  return (
    <section id="contact" className="relative bg-white/90 py-16 backdrop-blur-sm sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#32BDE0]">
              <Mail size={14} />
              Interactive Desk · Contact
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#172B3A] sm:text-4xl">
              Let&apos;s build{" "}
              <span className="text-[#147DA5]">something useful.</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#647B8B]">
              {isMobile
                ? "Tap any white & cyan desk card below to reach out via Email, LinkedIn, GitHub, or send a message."
                : "Drag the white & cyan cards across the desk mat or click any card to connect via Email, LinkedIn, GitHub, or the contact form."}
            </p>
          </div>

          {!isMobile && (
            <button
              type="button"
              onClick={() => setDeskResetKey((k) => k + 1)}
              className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#DCECF5] bg-[#F4FAFF] px-4 py-2 text-xs font-semibold text-[#172B3A] transition hover:border-[#32BDE0] hover:bg-[#EAF6FF]"
            >
              <RotateCcw size={13} className="text-[#32BDE0]" />
              Reset Desk Cards
            </button>
          )}
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: Light Blue Desk Mat */}
          <div
            ref={deskBoundsRef}
            key={deskResetKey}
            className="relative overflow-hidden rounded-3xl border border-[#CDEEFF] bg-gradient-to-br from-[#F4FAFF] via-[#EAF6FF] to-[#FFFFFF] p-4 shadow-card sm:p-7 lg:col-span-6"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#DCECF5] pb-3 sm:mb-5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#147DA5] sm:text-[11px]">
                DESK MAT · {isMobile ? "TAP CARDS" : "DRAG & CLICK CARDS"}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#647B8B]">
                <MapPin size={13} className="text-[#32BDE0]" />
                {profile.location}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
              {/* Email Card */}
              <motion.div
                drag={!isMobile}
                dragConstraints={deskBoundsRef}
                dragElastic={0.08}
                whileHover={{ y: -3 }}
                whileDrag={{ scale: 1.03, zIndex: 20 }}
                className="studio-card rounded-2xl p-4 sm:col-span-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF6FF] text-[#32BDE0]">
                      <Mail size={18} />
                    </span>
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#647B8B]">
                        Email Card
                      </span>
                      <p className="break-all text-sm font-bold text-[#172B3A]">
                        {profile.email}
                      </p>
                    </div>
                  </div>
                  {!isMobile && (
                    <GripHorizontal
                      size={16}
                      className="shrink-0 cursor-grab text-[#647B8B] active:cursor-grabbing"
                    />
                  )}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#32BDE0] px-4 py-1.5 text-xs font-semibold text-white shadow-cyan transition hover:bg-[#147DA5]"
                  >
                    Email Me
                    <ArrowUpRight size={13} />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DCECF5] bg-[#F4FAFF] px-4 py-1.5 text-xs font-semibold text-[#172B3A] transition hover:border-[#32BDE0] hover:bg-[#EAF6FF]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={13} className="text-[#32BDE0]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy size={13} className="text-[#147DA5]" />
                        Copy Email
                      </>
                    )}
                  </button>
                </div>
              </motion.div>

              {/* LinkedIn Card */}
              <motion.div
                drag={!isMobile}
                dragConstraints={deskBoundsRef}
                dragElastic={0.08}
                whileHover={{ y: -3 }}
                whileDrag={{ scale: 1.04, zIndex: 20 }}
                className="studio-card rounded-2xl p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF6FF] text-[#147DA5]">
                    <FaLinkedin size={18} />
                  </span>
                  {!isMobile && (
                    <GripHorizontal size={15} className="cursor-grab text-[#647B8B]" />
                  )}
                </div>
                <h3 className="mt-3 text-sm font-bold text-[#172B3A]">LinkedIn</h3>
                <p className="mt-0.5 text-xs text-[#647B8B]">
                  Professional network
                </p>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#147DA5] hover:text-[#32BDE0]"
                >
                  Open LinkedIn
                  <ArrowUpRight size={13} />
                </a>
              </motion.div>

              {/* GitHub Card */}
              <motion.div
                drag={!isMobile}
                dragConstraints={deskBoundsRef}
                dragElastic={0.08}
                whileHover={{ y: -3 }}
                whileDrag={{ scale: 1.04, zIndex: 20 }}
                className="studio-card rounded-2xl p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF6FF] text-[#172B3A]">
                    <FaGithub size={18} />
                  </span>
                  {!isMobile && (
                    <GripHorizontal size={15} className="cursor-grab text-[#647B8B]" />
                  )}
                </div>
                <h3 className="mt-3 text-sm font-bold text-[#172B3A]">GitHub</h3>
                <p className="mt-0.5 text-xs text-[#647B8B]">@Thirumalarao99</p>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#147DA5] hover:text-[#32BDE0]"
                >
                  View GitHub
                  <ArrowUpRight size={13} />
                </a>
              </motion.div>

              {/* Sky-Blue Sticky Note with Contact Button */}
              <motion.div
                drag={!isMobile}
                dragConstraints={deskBoundsRef}
                dragElastic={0.08}
                whileHover={{ y: -3 }}
                whileDrag={{ scale: 1.04, zIndex: 20 }}
                className="rounded-2xl border border-[#CDEEFF] bg-[#CDEEFF] p-4 text-[#172B3A] shadow-card"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#147DA5]">
                    <Phone size={12} />
                    STICKY NOTE
                  </span>
                  {!isMobile && (
                    <GripHorizontal size={15} className="cursor-grab text-[#147DA5]" />
                  )}
                </div>
                <p className="mt-2 text-xs font-bold">{profile.phone}</p>
                <p className="mt-1 text-[11px] text-[#172B3A]/80">
                  Open to React.js Frontend roles.
                </p>
                <button
                  type="button"
                  onClick={focusContactForm}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#32BDE0] px-4 py-1.5 text-xs font-semibold text-white shadow-cyan transition hover:bg-[#147DA5]"
                >
                  Contact Me
                  <Send size={12} />
                </button>
              </motion.div>

              {/* Instagram Card */}
              <motion.div
                drag={!isMobile}
                dragConstraints={deskBoundsRef}
                dragElastic={0.08}
                whileHover={{ y: -3 }}
                whileDrag={{ scale: 1.04, zIndex: 20 }}
                className="studio-card rounded-2xl p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF6FF] text-[#32BDE0]">
                    <FaInstagram size={18} />
                  </span>
                  {!isMobile && (
                    <GripHorizontal size={15} className="cursor-grab text-[#647B8B]" />
                  )}
                </div>
                <h3 className="mt-3 text-sm font-bold text-[#172B3A]">Instagram</h3>
                <p className="mt-0.5 text-xs text-[#647B8B]">@thiru.goud30</p>
                <a
                  href={profile.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#147DA5] hover:text-[#32BDE0]"
                >
                  Open Instagram
                  <ArrowUpRight size={13} />
                </a>
              </motion.div>
            </div>
          </div>

          {/* Right: Clean White Web3Forms Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="studio-card rounded-3xl p-5 sm:p-8 lg:col-span-6"
          >
            <div className="mb-5 flex items-center justify-between border-b border-[#DCECF5] pb-4 sm:mb-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#32BDE0]">
                  DIRECT MESSAGE
                </span>
                <h3 className="mt-1 text-lg font-bold text-[#172B3A] sm:text-xl">
                  Send a message
                </h3>
              </div>
              <span className="rounded-full border border-[#CDEEFF] bg-[#EAF6FF] px-3 py-0.5 text-[11px] font-semibold text-[#147DA5]">
                Inbox Ready
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold text-[#172B3A]"
                >
                  Your name
                </label>
                <input
                  ref={nameInputRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={100}
                  placeholder="Jane Smith"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#DCECF5] bg-[#F4FAFF] px-3.5 py-2.5 text-base text-[#172B3A] placeholder-[#647B8B]/60 transition focus:border-[#32BDE0] focus:bg-white focus:outline-none sm:text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold text-[#172B3A]"
                >
                  Email address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  placeholder="jane@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#DCECF5] bg-[#F4FAFF] px-3.5 py-2.5 text-base text-[#172B3A] placeholder-[#647B8B]/60 transition focus:border-[#32BDE0] focus:bg-white focus:outline-none sm:text-sm"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-semibold text-[#172B3A]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                maxLength={160}
                placeholder="Frontend role, project inquiry, or collaboration"
                value={formData.subject}
                onChange={handleChange}
                className="w-full rounded-xl border border-[#DCECF5] bg-[#F4FAFF] px-3.5 py-2.5 text-base text-[#172B3A] placeholder-[#647B8B]/60 transition focus:border-[#32BDE0] focus:bg-white focus:outline-none sm:text-sm"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold text-[#172B3A]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                maxLength={3000}
                placeholder="Tell me a little about what you're building..."
                value={formData.message}
                onChange={handleChange}
                className="w-full resize-none rounded-xl border border-[#DCECF5] bg-[#F4FAFF] px-3.5 py-2.5 text-base text-[#172B3A] placeholder-[#647B8B]/60 transition focus:border-[#32BDE0] focus:bg-white focus:outline-none sm:text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#32BDE0] px-6 py-3 text-sm font-semibold text-white shadow-cyan transition hover:bg-[#147DA5] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "loading" ? "Sending message..." : "Send Message"}
              <Send size={15} />
            </button>

            <p
              aria-live="polite"
              role={status === "error" ? "alert" : "status"}
              className={`mt-3 min-h-[20px] text-xs font-medium ${
                status === "success"
                  ? "text-[#147DA5]"
                  : status === "error"
                    ? "text-rose-600"
                    : "text-[#647B8B]"
              }`}
            >
              {status === "success" &&
                "Thanks for reaching out — your message was sent."}
              {status === "error" && errorMessage}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactDeskSection;
