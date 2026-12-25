export default function Footer() {
  return (
    <footer id="contact" className="bg-black px-5 py-12 text-sm text-gray-300">
      <div className="mx-auto grid max-w-[1120px] gap-8 md:grid-cols-3">
        <p>InvestoXpert is one of the fastest growing companies in real estate.</p>
        <address className="not-italic">
          C-87, 2nd Floor, Sector 63, Noida, Uttar Pradesh 201301<br />
          <a href="mailto:info@investoxpert.com">info@investoxpert.com</a>
        </address>
        <p>Home · Careers · About Us · Privacy Policy · Blog</p>
      </div>
    </footer>
  );
}