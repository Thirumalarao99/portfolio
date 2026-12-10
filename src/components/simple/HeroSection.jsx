import { ArrowDownRight, ArrowUpRight, Code2 } from "lucide-react";
import portrait from "../../assets/images/thiru2.png";
import { profile } from "../../data/portfolioData";

function HeroSection() {
  return (
    <section
      className="relative isolate flex items-center overflow-hidden bg-white [background-image:radial-gradient(circle_at_5%_38%,
                 rgba(244,186,36,0.85),radial-gradient(circle_at_21%_14%,rgba(240,126,40,0.88)_0_2px,transparent_2.5px),radial-gradient(circle_at_42%_76%,rgba(62,203,98,0.8)_0_2px,transparent_2.5px),
                 radial-gradient(circle_at_72%_21%,rgba(56,187,227,0.86)_0_2px,transparent_2.5px),radial-gradient(circle_at_94%_70%,rgba(240,126,40,0.82)_0_2px,transparent_2.5px),
                 linear-gradient(28deg,transparent_49.8%,rgba(219,224,238,0.28)_50%,transparent_50.2%)] [background-size:470px_360px,560px_430px,600px_420px,620px_480px,500px_370px,100%_100%] py-[clamp(28px,5vh,58px)] before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(circle,rgba(236,48,92,0.76)_0_2px,transparent_2.5px),radial-gradient(circle,rgba(64,194,224,0.85)_0_2px,transparent_2.5px),radial-gradient(circle,rgba(250,192,34,0.85)_0_2px,transparent_2.5px)] before:bg-[length:390px_320px,530px_380px,670px_490px] before:[background-position:8%_52%,92%_17%,61%_88%] before:bg-no-repeat before:content-[''] after:absolute after:bottom-[3%] after:left-[3%] after:right-[2%] after:h-px after:bg-[linear-gradient(90deg,transparent,rgba(24,37,138,0.08),transparent)] after:content-[''] max-[900px]:min-h-[610px] max-[900px]:max-h-none max-[700px]:min-h-0 max-[700px]:max-h-none max-[700px]:[background-size:350px_300px,400px_320px,420px_330px,440px_350px,390px_310px,100%_100%] max-[700px]:pt-[44px] max-[700px]:pb-12 max-[380px]:pt-[34px]"
      id="home"
    >
      <div className="relative z-[1] mx-auto grid w-[min(1120px,calc(100%_-_64px))] grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] items-center gap-[clamp(24px,5vw,72px)] min-[1400px]:w-[min(1220px,calc(100%_-_96px))] max-[900px]:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] max-[900px]:gap-[22px] max-[700px]:w-[calc(100%_-_40px)] max-[700px]:grid-cols-1 max-[700px]:gap-5 max-[380px]:w-[calc(100%_-_32px)]">
        <div className="relative z-[2] py-2 max-[700px]:p-0">
          <p className="mb-0 font-sans text-[17px] font-semibold not-italic text-[#84829b] max-[700px]:text-base">
            Hi there, I’m
          </p>
          <h1 className="m-0 max-w-[700px] whitespace-normal text-[clamp(42px,5.2vw,68px)] font-extrabold leading-[1.04] tracking-[-0.06em] text-[#10184f] max-[700px]:text-[clamp(38px,10.5vw,54px)] max-[380px]:text-[clamp(35px,10vw,42px)]">
            Thirumalarao<span className="text-[#ed315d]">.</span>
          </h1>
          <p className="mt-[9px] text-[clamp(18px,2.15vw,26px)] font-medium text-[#818198] max-[700px]:text-[clamp(18px,5vw,22px)]">
            Frontend Developer{" "}
            <span className="font-semibold text-[#141d72]">· React.js</span>
          </p>
          <p className="mt-[17px] max-w-[470px] text-[clamp(14px,1.4vw,16px)] leading-[1.7] text-[#85869a] max-[700px]:mt-[14px] max-[700px]:max-w-full max-[700px]:text-sm">
            I build clean, responsive web experiences with React.js and modern
            frontend tools.
          </p>
          <p className="mt-[18px] flex flex-wrap items-center gap-[10px] text-xs text-[#88899b]">
            React.js <i className="h-1 w-1 rounded-full bg-[#ef315e]" />{" "}
            JavaScript <i className="h-1 w-1 rounded-full bg-[#ef315e]" /> UI
            development
          </p>
          <div className="mt-[22px] flex flex-wrap gap-[10px] max-[700px]:mt-[18px] max-[700px]:gap-[9px] max-[380px]:grid">
            <a
              className="inline-flex min-h-[42px] items-center justify-center gap-3 rounded-[4px] border border-[#121b72] bg-[#121b72] px-[17px] text-xs font-semibold text-white transition-colors duration-150 hover:border-[#ed315d] hover:bg-[#ed315d] max-[380px]:w-full"
              href="#projects"
            >
              See my work <ArrowDownRight size={17} />
            </a>
            <a
              className="inline-flex min-h-[42px] items-center justify-center gap-3 rounded-[4px] border border-[#121b72] bg-white px-[17px] text-xs font-semibold text-[#121b72] transition-colors duration-150 hover:bg-[#121b72] hover:text-white max-[380px]:w-full"
              href={`mailto:${profile.email}`}
            >
              Message me <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="mt-[34px] flex flex-wrap items-center gap-5 text-[11px] text-[#88899b] max-[700px]:mt-[23px]">
            <span className="inline-flex items-center gap-2">
              <i className="h-[7px] w-[7px] rounded-full bg-[#ef315e]" />
              {profile.availability}
            </span>
            <span>{profile.location}</span>
          </div>
          <div className="mt-4 flex gap-2">
            <a
              className="grid h-9 w-9 place-items-center rounded-[3px] bg-[#121b72] text-white transition-colors duration-150 hover:bg-[#ed315d]"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Code2 size={17} />
            </a>
            <a
              className="grid h-9 w-9 place-items-center rounded-[3px] bg-[#121b72] text-white transition-colors duration-150 hover:bg-[#ed315d]"
              href={`mailto:${profile.email}`}
              aria-label="Email"
            >
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="relative flex h-[clamp(330px,39vw,460px)] w-full max-w-[560px] items-center justify-self-end overflow-visible bg-transparent min-[1400px]:max-w-[600px] max-[900px]:h-[clamp(300px,47vw,410px)] max-[700px]:h-[clamp(240px,70vw,340px)] max-[700px]:w-full max-[700px]:max-w-[430px] max-[700px]:justify-self-center max-[380px]:h-[250px]">
          <img
            className="relative z-[1] h-full w-full max-h-[460px] rounded-none object-contain object-center max-[700px]:max-h-full"
            src={portrait}
            alt="Illustration of U Thirumala Rao working at a computer"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
