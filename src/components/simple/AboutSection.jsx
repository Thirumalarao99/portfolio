import { introduction, profile } from "../../data/portfolioData";

function AboutSection() {
  return (
    <section className="bg-white py-9 max-[700px]:py-7" id="about">
      <div className="mx-auto grid w-[min(1120px,calc(100%_-_64px))] grid-cols-1 gap-3 max-[900px]:w-[calc(100%_-_40px)] max-[380px]:w-[calc(100%_-_32px)]">
        <div>
          <p className="mb-[10px] text-[10px] font-semibold tracking-[0.12em] text-[#77736d]"><span className="mr-[9px] text-portfolio-accent">01</span> ABOUT ME</p>
          <h2 className="m-0 text-[clamp(36px,4.5vw,56px)] font-bold leading-[1.04] tracking-[-0.07em] max-[700px]:text-[clamp(34px,9vw,48px)]">
            About <em className="font-serif font-normal italic text-portfolio-accent">me.</em>
          </h2>
        </div>
        <div>
          <p className="m-0 text-[clamp(19px,2.1vw,25px)] leading-[1.55] tracking-[-0.03em] max-[700px]:text-[19px]">{introduction}</p>
          <div className="mt-5 flex flex-wrap gap-9 border-t border-portfolio-line pt-[14px]">
            <div className="flex flex-col gap-[3px]">
              <span className="text-[9px] tracking-[0.1em] text-[#77736d]">FOCUS</span>
              <strong className="text-xs font-semibold">React.js &amp; UI development</strong>
            </div>
            <div className="flex flex-col gap-[3px]">
              <span className="text-[9px] tracking-[0.1em] text-[#77736d]">LOCATION</span>
              <strong className="text-xs font-semibold">{profile.location}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
