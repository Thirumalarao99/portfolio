import { useState } from "react";
import { ArrowUpRight, Mail, MapPin, Send } from "lucide-react";
import { FaGithub, FaInstagram } from "react-icons/fa";

const initialForm = { name: "", email: "", subject: "", message: "" };

const Contact = () => {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    if (status === "error") setStatus("idle");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: "7eba4c6a-8780-453b-bfce-4f30aa6ee985",
          ...formData,
        }),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        setStatus("error");
        setErrorMessage(result.message || "Message could not be sent. Please try again or email me directly.");
        return;
      }

      setStatus("success");
      setFormData(initialForm);
    } catch {
      setStatus("error");
      setErrorMessage("Could not connect to the message service. Please try again or email me directly.");
    }
  };

  return (
    <section className="contact-section section-pad" id="contact">
      <div className="section-wrap">
        <div className="contact-panel">
          <div className="contact-copy">
            <span className="section-kicker"><i /> HAVE A PROJECT IN MIND?</span>
            <h2>Let’s build<br /><span>something useful.</span></h2>
            <p>
              Have an idea, an opportunity, or just want to connect? Send me a
              note and I’ll get back to you.
            </p>
            <a className="contact-email" href="mailto:uppalathirumala8977@gmail.com">
              <span><Mail size={17} /></span>
              <span><small>EMAIL ME DIRECTLY</small>uppalathirumala8977@gmail.com</span>
              <ArrowUpRight size={15} />
            </a>
            <div className="contact-location"><MapPin size={14} /> Andhra Pradesh, India</div>
            <div className="contact-socials" aria-label="Social profiles">
              <a href="https://github.com/Thirumalarao99" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
              <a href="https://instagram.com/thiru.goud30" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-heading"><span>01 / CONTACT</span><h3>Tell me what you’re thinking.</h3></div>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="contact-name">Your name</label>
                <input id="contact-name" name="name" autoComplete="name" required maxLength={100} placeholder="Jane Smith" value={formData.name} onChange={handleChange} />
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">Email address</label>
                <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="jane@example.com" value={formData.email} onChange={handleChange} />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="contact-subject">Subject</label>
              <input id="contact-subject" name="subject" required maxLength={160} placeholder="What would you like to discuss?" value={formData.subject} onChange={handleChange} />
            </div>
            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" rows="4" required maxLength={3000} placeholder="A little context goes a long way..." value={formData.message} onChange={handleChange} />
            </div>
            <button className="button button-primary contact-submit" type="submit" disabled={status === "loading"}>
              {status === "loading" ? "Sending..." : "Send message"}
              <Send size={15} />
            </button>
            <p className={`form-message${status === "success" ? " is-success" : ""}${status === "error" ? " is-error" : ""}`} aria-live="polite" role={status === "error" ? "alert" : "status"}>
              {status === "success" && "Thanks for reaching out — your message was sent."}
              {status === "error" && errorMessage}
            </p>
          </form>
          <div className="contact-decoration" aria-hidden="true"><i /><i /><i /></div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
