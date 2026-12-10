import { journey } from "../../data/portfolioData";

function JourneySection() {
  return (
    <section className="bg-white py-9 max-[700px]:py-7" id="journey">
      <div className="mx-auto w-[min(1120px,calc(100%_-_64px))] max-[900px]:w-[calc(100%_-_40px)] max-[380px]:w-[calc(100%_-_32px)]">
        <div className="grid grid-cols-1 justify-items-start gap-3">
          <div>
            <p className="mb-[10px] text-[10px] font-semibold tracking-[0.12em] text-[#77736d]"><span className="mr-[9px] text-portfolio-accent">04</span> MY JOURNEY</p>
            <h2 className="m-0 text-[clamp(36px,4.5vw,56px)] font-bold leading-[1.04] tracking-[-0.07em] max-[700px]:text-[clamp(34px,9vw,48px)]">
              My development<br /><em className="font-serif font-normal italic text-portfolio-accent">journey.</em>
            </h2>
          </div>
          <p className="mt-3 max-w-[360px] text-sm text-portfolio-muted">
            Each step has added a new way to think about building for the web.
          </p>
        </div>
        <ol className="mt-7 grid list-none grid-cols-5 p-0 max-[700px]:mt-[22px] max-[700px]:grid-cols-1">
          {journey.map((step) => (
            <li className="min-h-[135px] border-t border-portfolio-line pr-4 pt-4 max-[700px]:grid max-[700px]:min-h-[94px] max-[700px]:grid-cols-[35px_1fr] max-[700px]:gap-2 max-[700px]:py-[14px]" key={step.number}>
              <span className="text-[10px] text-portfolio-accent">{step.number}</span>
              <div>
                <h3 className="mb-[6px] mt-[15px] text-[clamp(17px,1.8vw,21px)] font-semibold tracking-[-0.035em] max-[700px]:mb-1 max-[700px]:mt-0 max-[700px]:text-lg">{step.name}</h3>
                <p className="m-0 max-w-[190px] text-[11px] text-portfolio-muted">{step.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default JourneySection;
