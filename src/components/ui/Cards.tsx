import Image from "next/image";

type Item = { title: string; image: string; text: string };

export function Section({ title, tone = "bg-white", children }: { title: string; tone?: string; children: React.ReactNode }) {
  return (
    <section className={`${tone} px-5 py-14 md:px-10`}>
      <div className="mx-auto max-w-[1120px]">
        <h2 className="mb-8 text-2xl font-semibold md:text-3xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}

export function CardGrid({ items }: { items: Item[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <li key={item.title} className="overflow-hidden rounded-xl border border-gray-200 bg-white text-black">
          <div className="relative aspect-[4/3]">
            <Image src={item.image} alt={item.title} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
          </div>
          <div className="p-4">
            <h3 className="font-semibold">{item.title}</h3>
            {item.text && <p className="mt-1 text-sm text-gray-600">{item.text}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}