import { profile } from "../../data/portfolioData";

function Footer() {
  return (
    <footer className="flex min-h-[74px] items-center justify-between gap-4 bg-white px-[max(32px,calc((100%_-_1120px)_/_2))] py-[17px] text-[10px] text-[#686a6e] max-[700px]:items-start max-[700px]:flex-col max-[700px]:gap-[6px] max-[700px]:px-5 max-[700px]:py-[18px]">
      <span className="font-bold text-portfolio-ink">{profile.name}<i className="text-portfolio-accent not-italic">.</i></span>
      <span>Frontend Developer · {profile.location}</span>
      <a className="hover:text-portfolio-accent-dark" href="#home">Back to top ↑</a>
    </footer>
  );
}

export default Footer;
