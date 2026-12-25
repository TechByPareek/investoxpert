const developers = ["Palm Olympia", "M3M", "LODHA", "DLF", "SOBHA", "OMAXE", "EMAAR"];

export default function TrustedDevelopers() {
  return (
    <section className="bg-gray-50 px-5 py-8">
      <ul className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-center gap-x-10 gap-y-4 font-semibold">
        <li className="text-xs uppercase text-gray-500">Our trusted developers</li>
        {developers.map((name) => (
          <li key={name}>{name}</li>
        ))}
        <li className="rounded border border-black px-3 py-1 text-xs">& 50+ More</li>
      </ul>
    </section>
  );
}