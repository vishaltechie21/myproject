import Image from "next/image";

type ScreenProps = {
  src: string;
  alt: string;
  sizes?: string;
  eager?: boolean;
  className?: string;
};

/** Which part of the screen stays visible on a phone: the side menu goes, the content stays. */
function phoneFocus(src: string) {
  if (src.includes("factory-workorder")) return "object-center";
  return src.includes("/crm-") || src.includes("/accounts-") ? "object-[85%_0]" : "object-right";
}

/** A real screen of the software. On phones the side menu is cropped away so the text stays readable. */
export default function Screen({ src, alt, sizes = "(max-width: 640px) 134vw, (max-width: 1024px) 100vw, 60vw", eager = false, className = "" }: ScreenProps) {
  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-white shadow-[0_24px_60px_-28px_rgba(8,27,31,0.35)] ${className}`}>
      <Image src={src} alt={alt} width={1920} height={1080} sizes={sizes} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} className={`aspect-[4/3] w-full object-cover sm:aspect-video ${phoneFocus(src)}`} />
    </div>
  );
}
