import { skills } from "../../data/portfolioData";

function SkillsSection() {
  return (
    <section className="bg-white py-9 max-[700px]:py-7" id="skills">
      <div className="mx-auto w-[min(1120px,calc(100%_-_64px))] max-[900px]:w-[calc(100%_-_40px)] max-[380px]:w-[calc(100%_-_32px)]">
        <div>
          <p className="mb-[10px] text-[10px] font-semibold tracking-[0.12em] text-[#77736d]"><span className="mr-[9px] text-portfolio-accent">02</span> MY TOOLKIT</p>
          <h2 className="m-0 text-[clamp(36px,4.5vw,56px)] font-bold leading-[1.04] tracking-[-0.07em] max-[700px]:text-[clamp(34px,9vw,48px)]">
            Skills &amp;<br /><em className="font-serif font-normal italic text-portfolio-accent">tools.</em>
          </h2>
        </div>
        <p className="mt-3 max-w-[360px] text-sm text-portfolio-muted">
          A practical set of frontend tools and ideas I use to build responsive interfaces.
        </p>
        <ul className="mt-[22px] grid list-none grid-cols-5 gap-x-4 p-0 max-[900px]:grid-cols-4 max-[700px]:mt-[22px] max-[700px]:grid-cols-2 max-[700px]:gap-x-[14px]">
          {skills.map((skill) => (
            <li className="flex min-h-[100px] flex-col gap-[7px] border-t border-portfolio-line py-[15px] max-[700px]:min-h-[88px]" key={skill.name}>
              <strong className="text-sm font-semibold">{skill.name}</strong>
              <span className="text-[11px] leading-[1.5] text-portfolio-muted">{skill.description}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default SkillsSection;
