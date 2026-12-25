export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-10">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-6 md:px-10">
        <a href="/" className="text-xl font-bold leading-5 text-white">
          INVESTO<br />XPERT
        </a>
        <a href="#contact" className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black">
          Contact Us
        </a>
      </div>
    </header>
  );
}