import { ArrowDown, ArrowUpRight, Code2, Mail } from "lucide-react";
import { profile } from "../../data/portfolioData";

function ContactSection() {
  return (
    <section className="bg-[#f0f2f8] py-9 max-[700px]:py-7" id="contact">
      <div className="mx-auto grid w-[min(1120px,calc(100%_-_64px))] grid-cols-[1fr_0.8fr] items-end gap-[50px] max-[900px]:w-[calc(100%_-_40px)] max-[700px]:grid-cols-1 max-[700px]:gap-6 max-[380px]:w-[calc(100%_-_32px)]">
        <div>
          <p className="mb-[10px] text-[10px] font-semibold tracking-[0.12em] text-[#77736d]"><span className="mr-[9px] text-portfolio-accent">06</span> GET IN TOUCH</p>
          <h2 className="m-0 text-[clamp(36px,4.5vw,56px)] font-bold leading-[1.04] tracking-[-0.07em] max-[700px]:text-[clamp(34px,9vw,48px)]">
            Have an idea?<br /><em className="font-serif font-normal italic text-portfolio-accent">Let’s talk.</em>
          </h2>
          <p className="mb-0 mt-[21px] max-w-[440px] text-sm text-[#5f6479]">I’m available for frontend opportunities and thoughtful collaborations.</p>
          <a className="mt-[23px] inline-flex min-h-[42px] items-center justify-center gap-3 rounded-[4px] border border-[#121b72] bg-[#121b72] px-[17px] text-xs font-semibold text-white transition-colors duration-150 hover:border-[#ed315d] hover:bg-[#ed315d]" href={`mailto:${profile.email}`}>
            Email me <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="flex flex-col border-t border-[rgba(23,25,29,0.2)] max-[700px]:mt-[15px]">
          <a className="flex items-center gap-[10px] border-b border-[rgba(23,25,29,0.2)] py-[14px] text-xs hover:text-portfolio-accent" href={`mailto:${profile.email}`}><Mail size={18} />{profile.email}<ArrowUpRight className="ml-auto text-portfolio-accent" size={14} /></a>
          <a className="flex items-center gap-[10px] border-b border-[rgba(23,25,29,0.2)] py-[14px] text-xs hover:text-portfolio-accent" href={profile.github} target="_blank" rel="noreferrer"><Code2 size={18} />GitHub<ArrowUpRight className="ml-auto text-portfolio-accent" size={14} /></a>
          <a className="flex items-center gap-[10px] border-b border-[rgba(23,25,29,0.2)] py-[14px] text-xs hover:text-portfolio-accent" href={profile.resumePath} download><ArrowDown size={18} />Download resume<ArrowUpRight className="ml-auto text-portfolio-accent" size={14} /></a>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
