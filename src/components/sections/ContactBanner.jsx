import { Link } from "react-router-dom";
import { profile } from "../../data/portfolio.js";
import ArrowIcon from "../icons/ArrowIcon.jsx";
import Reveal from "../ui/Reveal.jsx";
import SectionLabel from "../ui/SectionLabel.jsx";

export default function ContactBanner() {
  return (
    <section className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12 lg:pb-28">
      <Reveal className="contact-panel relative mx-auto max-w-[1240px] overflow-hidden rounded-[24px] border border-lilac/20 px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-[76px]">
        <div className="contact-glow pointer-events-none absolute -right-20 -top-56 h-[520px] w-[520px] rounded-full blur-[100px]" />
        <div className="relative grid items-end gap-8 md:grid-cols-[1fr_auto] md:gap-12">
          <div>
            <SectionLabel className="mb-5">LET&apos;S BUILD SOMETHING USEFUL</SectionLabel>
            <h2 className="max-w-[740px] text-[clamp(2.45rem,6.3vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.075em] text-paper">
              Have a project?
              <br />
              <span className="text-lilac">Let&apos;s talk.</span>
            </h2>
            <p className="mt-5 max-w-[485px] text-[14px] leading-7 text-muted sm:text-[15px]">
              Have a product to build or a system to improve? Tell me what
              you&apos;re working on and we&apos;ll find a good next step.
            </p>
          </div>
          <Link
            className="button-primary relative shrink-0 self-start md:self-end"
            to="/contact"
          >
            Get in touch <ArrowIcon className="h-[18px] w-[18px]" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
