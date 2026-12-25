import Image from "next/image";
import SearchBox from "@/components/ui/SearchBox";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-black text-white">
      <Image
        src="/images/img-006.webp"
        alt="A family relaxing together in their living room"
        fill
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        className="object-cover object-[70%_top]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />

      <div className="relative mx-auto flex min-h-[720px] max-w-[1440px] flex-col justify-end px-5 pb-12 pt-32 md:px-10 lg:min-h-[900px] xl:px-40">
        <p className="text-base uppercase md:text-2xl">Trusted by 10,000+ property buyers</p>
        <h1 className="font-bold tracking-tight">
          <span className="block text-6xl md:text-[100px] md:leading-none">India’s</span>
          <span className="block text-2xl md:text-[56px] md:leading-tight">
            <span className="text-brand">#1</span> Real Estate Partner
          </span>
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed md:text-base">
          We don’t just help you find a property. From identifying high-potential
          opportunities to supporting you beyond the purchase, InvestoXpert brings the
          expertise needed to help you invest with confidence all across India.
        </p>
        <SearchBox />
      </div>
    </section>
  );
}