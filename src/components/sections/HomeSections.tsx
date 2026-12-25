import Image from "next/image";
import { CardGrid, Section } from "@/components/ui/Cards";
import * as data from "@/data/home";

function Tiles({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <li key={item} className="rounded-xl border border-gray-200 bg-white p-6 text-center font-medium text-black">{item}</li>
      ))}
    </ul>
  );
}

function Banner({ image, title, action }: { image: string; title: string; action: string }) {
  return (
    <section className="relative bg-black px-5 py-20 text-center text-white">
      <Image src={image} alt="" fill sizes="100vw" className="object-cover opacity-40" />
      <div className="relative">
        <h2 className="mb-6 text-2xl font-semibold md:text-4xl">{title}</h2>
        <a href="#contact" className="inline-block rounded-lg bg-brand px-6 py-3 text-sm">{action}</a>
      </div>
    </section>
  );
}

export default function HomeSections() {
  return (
    <>
      <Section title="Featured Projects in Gurgaon"><CardGrid items={data.projects} /></Section>
      <Section title="Fastest Growing Real Estate Markets in India"><CardGrid items={data.markets} /></Section>
      <Section title="Insights That Move Markets"><CardGrid items={data.insights} /></Section>
      <Section title="A Decade of Trust. A Legacy of Excellence." tone="bg-slate-100"><CardGrid items={data.awards} /></Section>
      <Banner image="/images/img-099.webp" title="Schedule a Free Consultation" action="Contact Us" />
      <Section title="Why Thousands Trust InvestoXpert" tone="bg-stone-100"><Tiles items={data.reasons} /></Section>
      <Section title="Across Cities. United by Expertise."><CardGrid items={data.offices} /></Section>
      <Section title="Our Numbers" tone="bg-rose-950 text-white"><Tiles items={data.stats} /></Section>
      <Section title="Their Stories Say It Best" tone="bg-neutral-900 text-white"><CardGrid items={data.stories} /></Section>
      <Section title="Meet, Learn & Grow Together"><CardGrid items={data.events} /></Section>
      <Banner image="/images/img-088.webp" title="Buy Your Dream Home with Confidence" action="Get Started" />
      <Section title="Our Commitment, Your Growth"><CardGrid items={data.steps} /></Section>
      <Section title="What We Stand For" tone="bg-gray-50"><Tiles items={data.values} /></Section>
      <Banner image="/images/img-108.webp" title="Your Dream Home Is Just One Connection Away" action="Connect With Us Now" />
      <Section title="Every Great Investment Starts With A Conversation">
        {data.faqs.map((question) => (
          <details key={question} className="border-b border-gray-200 py-4">
            <summary className="cursor-pointer font-medium">{question}</summary>
            <p className="mt-2 text-sm text-gray-600">Our advisors will guide you. Contact us for details.</p>
          </details>
        ))}
      </Section>
    </>
  );
}