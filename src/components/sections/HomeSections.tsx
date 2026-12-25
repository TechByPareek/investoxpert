import Image from "next/image";
import { NewsCard, PropertyCard, Section } from "@/components/ui/Cards";
import * as data from "@/data/home";

const button = "inline-block rounded bg-brand px-6 py-3 text-sm text-white";

export default function HomeSections() {
  const [main, ...others] = data.stories;

  return (
    <>
      <Section label="Feature Projects" title="Featured Projects in Gurgaon">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{data.projects.map((p) => <PropertyCard key={p.title} {...p} />)}</ul>
      </Section>
      <Section label="Explore Market" title="Fastest Growing Real Estate Markets in India">
        <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-5">{data.markets.map((m) => <PropertyCard key={m.title} {...m} />)}</ul>
      </Section>
      <Section label="Market Intelligence" title="Insights That Move Markets">
        <ul className="grid gap-5 lg:grid-cols-2">{data.insights.map((n) => <NewsCard key={n.title} {...n} />)}</ul>
      </Section>
      <Section label="Award & Recognition" title="A Decade of Trust. A Legacy of Excellence." tone="bg-slate-100">
        <ul className="grid gap-5 lg:grid-cols-2">{data.awards.map((a) => <NewsCard key={a.title} {...a} />)}</ul>
      </Section>

      <section className="relative bg-black px-5 py-20 text-white">
        <Image src="/images/img-094.webp" alt="" fill sizes="100vw" className="object-cover opacity-40" />
        <div className="relative mx-auto max-w-[1120px]">
          <p className="uppercase">Your journey starts here</p>
          <h2 className="my-3 text-3xl font-semibold md:text-4xl">Schedule a Free Consultation</h2>
          <p className="mb-6 max-w-lg text-sm">We’re here to listen, guide and make your dream home a reality, step by step.</p>
          <a href="#contact" className={button}>Contact Us</a>
        </div>
      </section>

      <Section label="Why InvestoXpert" title="Why Thousands Trust InvestoXpert" tone="bg-stone-100">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.reasons.map(([title, text]) => (
            <li key={title} className="rounded-lg bg-white p-5 shadow">
              <h3 className="text-sm font-semibold">{title}</h3>
              <p className="mt-2 text-xs text-gray-600">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Our Presence" title="Across Cities. United by Expertise.">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{data.offices.map((o) => <PropertyCard key={o.title} {...o} />)}</ul>
        <ul className="mt-5 grid grid-cols-2 gap-6 rounded-xl bg-gradient-to-r from-[#2a0610] via-[#83102f] to-[#2a0610] p-6 text-white lg:grid-cols-4">
          {data.stats.map(([value, label]) => (
            <li key={label}><p className="text-2xl font-semibold">{value}</p><p className="text-xs">{label}</p></li>
          ))}
        </ul>
      </Section>

      <Section label="Video Testimonials" title="Their Stories Say It Best" tone="bg-[#0c130f] text-white">
        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <figure>
            <div className="relative aspect-video">
              <Image src={main.image} alt={main.title} fill sizes="(min-width: 1024px) 66vw, 100vw" className="rounded-lg object-cover" />
            </div>
            <figcaption className="mt-3 text-sm">“The InvestoXpert team made everything easy to understand.” — {main.title}</figcaption>
          </figure>
          <ul className="space-y-3">
            {others.map((s) => (
              <li key={s.title} className="flex items-center gap-4 rounded border border-white/20 p-2">
                <Image src={s.image} alt={s.title} width={96} height={72} className="h-[72px] w-24 rounded object-cover" />
                <span className="text-sm">{s.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section label="Past Events" title="Meet, Learn & Grow Together">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          {data.events.map((e) => (
            <li key={e.title} className="relative h-64 overflow-hidden rounded-lg">
              <Image src={e.image} alt={e.title} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black p-3 text-xs text-white">{e.title}</p>
            </li>
          ))}
        </ul>
      </Section>

      <section className="px-5 md:px-10">
        <div className="relative mx-auto max-w-[1120px] overflow-hidden bg-black text-white">
          <Image src="/images/img-088.webp" alt="" fill sizes="(min-width: 1120px) 1120px, 100vw" className="object-cover object-right" />
          <div className="relative bg-gradient-to-r from-black via-black/80 to-transparent p-8 md:p-12">
            <p className="text-sm uppercase text-brand">Our investment journey</p>
            <h2 className="my-3 max-w-sm text-3xl font-semibold">Buy Your Dream Home with Confidence</h2>
            <p className="max-w-xs text-sm">Our team guides you from property search to home ownership.</p>
          </div>
        </div>
      </section>

      <Section label="" title="Our Commitment. Your Growth.">
        <ol className="space-y-6">
          {data.steps.map((step, i) => (
            <li key={step.title} className="grid items-center gap-4 md:grid-cols-2 md:gap-16">
              <div className={`relative aspect-video ${i % 2 ? "md:order-2" : ""}`}>
                <Image src={step.image} alt={step.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="rounded-lg object-cover" />
              </div>
              <div>
                <p className="text-2xl text-brand">0{i + 1}</p>
                <h3 className="font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section label="Our values" title="What We Stand For" tone="bg-gray-50">
        <div className="relative mb-5 aspect-[16/7]">
          <Image src="/images/img-102.webp" alt="The InvestoXpert team" fill sizes="(min-width: 1120px) 1120px, 100vw" className="rounded-lg object-cover" />
        </div>
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {data.values.map((v) => <li key={v} className="rounded-lg bg-white p-6 text-center text-sm font-semibold uppercase shadow">{v}</li>)}
        </ul>
      </Section>

      <section className="bg-gray-100 px-5 py-12">
        <div className="mx-auto grid max-w-[1120px] items-center gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold md:text-4xl">Your Dream Home Is Just One Connection Away</h2>
            <p className="my-5 text-sm">Expert guidance and the right opportunities to help you invest with confidence.</p>
            <a href="#contact" className={button}>Connect With Us Now →</a>
          </div>
          <Image src="/images/img-107.webp" alt="A happy family" width={800} height={534} className="h-auto w-full" />
        </div>
      </section>

      <section className="grid md:grid-cols-[3fr_2fr]">
        <div className="self-center px-5 py-12 md:px-16">
          <p className="text-xs uppercase text-brand">Frequently asked questions</p>
          <h2 className="my-4 text-3xl font-semibold md:text-4xl">Every Great Investment Starts With <span className="text-brand">A Conversation</span></h2>
          <a href="#contact" className={button}>Schedule a Free Consultation</a>
        </div>
        <div className="relative min-h-72">
          <Image src="/images/img-108.webp" alt="Advisors meeting clients" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
        </div>
      </section>

      <Section label="FAQs" title="Still have questions?">
        {data.faqs.map((q) => (
          <details key={q} className="border-b border-gray-200 py-3">
            <summary className="cursor-pointer text-sm">{q}</summary>
            <p className="mt-2 text-sm text-gray-600">Contact our advisors for details.</p>
          </details>
        ))}
      </Section>
    </>
  );
}