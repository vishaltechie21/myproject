import DemoButton from "./DemoButton";
import { enquiryApp, enquiryUrl } from "@/lib/contact";

type CtaBandProps = {
  title?: string;
  text?: string;
  interest?: string;
};

export default function CtaBand({
  title = "See it with your own work in mind",
  text = "Tell us what your business does. We will show you the screens that matter to you, on a free call.",
  interest,
}: CtaBandProps) {
  return (
    <section className="bg-brand-dark text-white">
      <div className="wrap flex flex-col gap-8 py-14 lg:flex-row lg:items-center lg:justify-between lg:py-16">
        <div className="max-w-xl">
          <h2 className="text-balance text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">{title}</h2>
          <p className="mt-3 text-lg leading-relaxed text-teal-50/85">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <DemoButton className="btn bg-white text-brand-dark hover:bg-brand-soft" interest={interest} />
          <a href={enquiryUrl("Hi Vishray, I want to know more about your software.")} target="_blank" rel="noopener noreferrer" className="btn border border-white/40 text-white hover:bg-white/10">
            Ask on {enquiryApp}
          </a>
        </div>
      </div>
    </section>
  );
}
