import { ArrowUpRight } from "lucide-react";
import { profile, projects } from "../../data/portfolioData";

function ProjectsSection() {
  return (
    <section className="bg-white py-9 max-[700px]:py-7" id="projects">
      <div className="mx-auto w-[min(1120px,calc(100%_-_64px))] max-[900px]:w-[calc(100%_-_40px)] max-[380px]:w-[calc(100%_-_32px)]">
        <div className="grid grid-cols-1 justify-items-start gap-3">
          <div>
            <p className="mb-[10px] text-[10px] font-semibold tracking-[0.12em] text-[#77736d]"><span className="mr-[9px] text-portfolio-accent">03</span> SELECTED WORK</p>
            <h2 className="m-0 text-[clamp(36px,4.5vw,56px)] font-bold leading-[1.04] tracking-[-0.07em] max-[700px]:text-[clamp(34px,9vw,48px)]">
              Selected<br /><em className="font-serif font-normal italic text-portfolio-accent">projects.</em>
            </h2>
          </div>
          <a className="mt-1 inline-flex items-center gap-[7px] text-xs text-[#42454a] hover:text-portfolio-accent-dark" href={profile.github} target="_blank" rel="noreferrer">
            GitHub profile <ArrowUpRight size={15} />
          </a>
          <p className="m-0 max-w-[38ch] text-[11px] leading-[1.5] text-portfolio-muted">
            Project screenshots and project-specific links weren’t included in the supplied materials.
          </p>
        </div>
        <div className="mt-7 grid grid-cols-3 gap-[15px] max-[900px]:grid-cols-1 max-[700px]:mt-[22px] max-[700px]:gap-[10px]">
          {projects.map((project) => (
            <article className="flex min-w-0 flex-col border border-portfolio-line bg-white p-[21px] transition-colors duration-150 hover:border-[#aab1d9] max-[700px]:p-[17px]" key={project.id}>
              <div className="flex items-center justify-between gap-[10px]">
                <span className="text-[9px] tracking-[0.08em] text-portfolio-accent">{project.number}</span>
                <span className="text-right text-[9px] tracking-[0.08em] text-[#77736d]">{project.category}</span>
              </div>
              <div className="mt-[26px] flex-1 max-[900px]:max-w-[620px]">
                <div>
                  <h3 className="mb-[11px] mt-0 text-[clamp(21px,2vw,28px)] font-semibold tracking-[-0.045em] max-[700px]:text-2xl">{project.title}</h3>
                  <p className="m-0 min-h-0 text-xs text-portfolio-muted">{project.description}</p>
                </div>
                <div className="mt-5 flex flex-col gap-1 border-t border-portfolio-line pt-[13px]">
                  <span className="text-[9px] tracking-[0.1em] text-[#77736d]">MY CONTRIBUTION</span>
                  <strong className="text-[11px] font-semibold">{project.role}</strong>
                </div>
              </div>
              <div className="mt-[18px]">
                <div className="flex flex-wrap gap-[6px]">
                  {project.technologies.length > 0
                    ? project.technologies.map((technology) => <span className="rounded-full border border-portfolio-line px-[7px] py-1 text-[9px] text-[#54565a]" key={technology}>{technology}</span>)
                    : <span className="rounded-full border border-portfolio-line px-[7px] py-1 text-[9px] text-[#54565a]">Technology details not provided</span>}
                </div>
                <a className="mt-[17px] inline-flex items-center gap-[6px] text-[11px] font-semibold text-portfolio-accent" href={`mailto:${profile.email}?subject=${encodeURIComponent(`Ask about ${project.title}`)}`}>
                  Ask about this project <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
