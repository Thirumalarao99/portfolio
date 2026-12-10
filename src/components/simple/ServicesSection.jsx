import { services } from "../../data/portfolioData";

function ServicesSection() {
  return (
    <section className="bg-white py-9 max-[700px]:py-7" id="services">
      <div className="mx-auto w-[min(1120px,calc(100%_-_64px))] max-[900px]:w-[calc(100%_-_40px)] max-[380px]:w-[calc(100%_-_32px)]">
        <div>
          <p className="mb-[10px] text-[10px] font-semibold tracking-[0.12em] text-[#77736d]"><span className="mr-[9px] text-portfolio-accent">05</span> WHAT I DO</p>
          <h2 className="m-0 text-[clamp(36px,4.5vw,56px)] font-bold leading-[1.04] tracking-[-0.07em] max-[700px]:text-[clamp(34px,9vw,48px)]">
            What I can<br /><em className="font-serif font-normal italic text-portfolio-accent">do.</em>
          </h2>
        </div>
        <div className="mt-[26px] grid grid-cols-2 gap-x-10 max-[700px]:mt-[22px] max-[700px]:grid-cols-1 max-[700px]:gap-0">
          {services.map((service, index) => (
            <article className="grid grid-cols-[40px_1fr] gap-3 border-t border-portfolio-line py-[19px]" key={service.title}>
              <span className="text-[10px] text-portfolio-accent">0{index + 1}</span>
              <div>
                <h3 className="mb-1 mt-0 text-base font-semibold">{service.title}</h3>
                <p className="m-0 text-xs text-portfolio-muted">{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
