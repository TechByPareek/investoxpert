import Image from "next/image";

export function Section({ label, title, tone = "bg-white", children }: { label: string; title: string; tone?: string; children: React.ReactNode }) {
  return (
    <section className={`${tone} px-5 py-14 md:px-10`}>
      <div className="mx-auto max-w-[1120px]">
        <p className="text-sm uppercase text-brand">{label}</p>
        <h2 className="mb-8 text-2xl font-semibold">{title}</h2>
        {children}
      </div>
    </section>
  );
}

type Card = { tag: string; title: string; lines: string[]; action: string; image: string };

export function PropertyCard({ tag, title, lines, action, image }: Card) {
  return (
    <li className="flex flex-col overflow-hidden rounded-xl bg-white shadow-md">
      <div className="relative aspect-[4/3]">
        <Image src={image} alt={title} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
        {tag && <span className="absolute left-2 top-2 rounded bg-brand px-3 py-1 text-xs text-white">{tag}</span>}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-semibold">{title}</h3>
        {lines.map((line) => <p key={line} className="text-xs text-gray-600">{line}</p>)}
        <a href="#contact" className="mt-auto rounded bg-brand py-2 text-center text-xs text-white">{action}</a>
      </div>
    </li>
  );
}

export function NewsCard({ tag, title, text, image }: { tag: string; title: string; text: string; image: string }) {
  return (
    <li className="flex flex-col gap-4 rounded-xl bg-white p-3 shadow-md sm:flex-row">
      <div className="relative aspect-[4/3] shrink-0 sm:w-48">
        <Image src={image} alt={title} fill sizes="(min-width: 640px) 192px, 100vw" className="rounded-lg object-cover" />
      </div>
      <div>
        <span className="rounded bg-brand px-3 py-1 text-xs text-white">{tag}</span>
        <h3 className="mt-3 font-medium">{title}</h3>
        <p className="mt-2 text-xs text-gray-600">{text}</p>
      </div>
    </li>
  );
}