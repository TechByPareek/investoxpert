import Image from "next/image";
import SearchBox from "@/components/ui/SearchBox";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-black text-white">
      <div className="absolute inset-0 lg:left-[10%]">
        <Image
          src="/images/img-006.webp"
          alt="A family relaxing together in their living room"
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="-scale-x-100 object-cover object-[30%_top] lg:object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-[680px] max-w-[1440px] flex-col justify-end px-5 pb-10 pt-28 md:px-10 xl:px-40">
        <p className="text-base uppercase md:text-lg">Trusted by 10,000+ property buyers</p>
        <h1 className="font-bold tracking-tight">
          <span className="block text-6xl md:text-7xl">India’s</span>
          <span className="block text-2xl md:text-3xl">
            <span className="text-brand">#1</span> Real Estate Partner
          </span>
        </h1>
        <p className="mt-4 max-w-sm text-sm leading-relaxed">
          We don’t just help you find a property. From identifying high-potential
          opportunities to supporting you beyond the purchase, InvestoXpert brings the
          expertise needed to help you invest with confidence all across India.
        </p>
        <SearchBox />
      </div>
    </section>
  );
}