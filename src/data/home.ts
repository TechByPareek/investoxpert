const img = (n: string) => `/images/img-${n}.webp`;

export const projects = [
  ["Luxury", "Samsara Vilasa 2.0", "Sector 63, Gurgaon", "₹4.97 Cr*", "015"],
  ["New Launch", "Ace The Nest Noida", "Sector 22A, Greater Noida", "₹55 Lakhs*", "017"],
  ["Premium", "M3M Capital Gurgaon", "Sector 113, Gurugram", "₹2.93 Cr*", "019"],
  ["High ROI", "Emaar Urban Oasis", "Sector 71, Gurgaon", "₹4 Cr*", "020"],
].map(([tag, title, place, price, n]) => ({ tag, title, lines: [place, `${price} Onwards`], action: "View Details", image: img(n) }));

export const markets = [
  ["Gurgaon", "16,500", "025"], ["Noida", "6,250", "026"], ["Pune", "9,200", "027"],
  ["Mumbai", "27,000", "028"], ["Bangalore", "11,000", "029"],
].map(([title, price, n]) => ({ tag: "", title, lines: [`Avg Price ₹${price}/sq. ft.`], action: `Explore ${title}`, image: img(n) }));

export const insights = [
  ["Market Insights", "Regional Plan 2041: A New Era for NCR", "Featured by United News of India", "035"],
  ["Market Insights", "What Really Determines Real Estate Returns Today", "Why infrastructure-led growth is key", "037"],
  ["Market Insights", "Jewar Airport Inaugurated", "Property prices along Yamuna Expressway surge", "039"],
  ["Market Insights", "North Chennai’s New Momentum", "From industrial hub to residential destination", "041"],
].map(([tag, title, text, n]) => ({ tag, title, text, image: img(n) }));

export const awards = [
  ["Award", "Excellent Iconic Real Estate Consultancy", "ET Now Business Conclave & Awards", "047"],
  ["Award", "Excellence in Real Estate Consultancy (2025)", "ET Leadership Excellence Awards (North)", "048"],
  ["Award", "Emerging Proptech Brand of the Year", "Young Industry Leaders Award", "049"],
  ["Media Coverage", "Excellence in Real Estate Advisory Services (2024)", "Times Realty & Infrastructure", "051"],
].map(([tag, title, text, n]) => ({ tag, title, text, image: img(n) }));

export const reasons = [
  ["Verified Network", "We only partner with trusted, Grade A developers."],
  ["Strategic Advisory", "Personalized guidance aligned with your investment goals."],
  ["Research-Led Insights", "Recommendations backed by market research and local expertise."],
  ["End-to-End Assistance", "From property selection to post-sales support."],
];

export const offices = [
  ["Noida HQ", "3rd Floor, Riana Aurelia, Plot 93-94, Sector 136, Noida 201305", "071"],
  ["Gurgaon", "912-915, 9th Floor, JMD Megapolis, Sohna Road, Sector 48, Gurugram 122018", "073"],
  ["Dubai", "2107, Conrad Business Towers, Sheikh Zayed Road, Dubai, UAE", "074"],
  ["Mumbai (Thane West)", "B-804, 8th Floor, B-Wing, Lodha Supremus, Kolshet Road, Thane 400607", "075"],
  ["Pune", "Floor 8, Office 810 & 811, Nyati Emporious, Baner, Pune 411045", "076"],
  ["Bangalore", "307, Joy Life, 1st & 2nd Floor, HRBR Layout, Bengaluru 560043", "072"],
  ["Hyderabad", "Manjeera Trinity Corporate, #206, KPHB 3rd Phase, Kukatpally 500072", "077"],
  ["Kolkata", "Mani Casadona, 5th Floor, Action Area II-F, Newtown, Kolkata 700156", "078"],
].map(([title, address, n], i) => ({
  tag: i === 0 ? "Head Office" : "Experience Centre",
  title,
  lines: [address, "Mon - Fri: 9:30 AM - 6:30 PM", "+91 98800 83870", "info@investoxpert.com"],
  action: "Book Appointment",
  image: img(n),
}));

export const stats = [["8", "Experience Centres"], ["200+", "Investment Advisors"], ["5,000+", "Client Meetings"], ["Pan India", "Presence"]];
export const stories = [["Rahul & Nisha Malhotra", "080"], ["Vikram Mehta", "081"], ["Rahul Sharma", "082"], ["Rajeev Mehta", "083"]].map(([title, n]) => ({ title, image: img(n) }));
export const events = [["MAPPIC 2025", "084"], ["InvestoXpert Property Expo", "085"], ["Maha Property Day 2024", "086"], ["Maha Property Day", "087"]].map(([title, n]) => ({ title, image: img(n) }));

export const steps = [
  ["Select Property", "Browse verified properties and choose what fits your needs and budget.", "098"],
  ["Meet Our Expert", "Get expert advice to make the right decision with confidence.", "090"],
  ["Visit Property", "Schedule a visit and experience the property firsthand.", "099"],
  ["Loan Assistance", "We help you find the right home loan.", "091"],
  ["Book Your Home", "Complete the paperwork with our support.", "089"],
  ["Customer Support", "We are here to help after your purchase.", "093"],
].map(([title, text, n]) => ({ title, text, image: img(n) }));

export const values = ["Integrity", "Accountability", "Client Commitment", "Excellence"];
export const faqs = [
  "How does InvestoXpert help me choose the right property?",
  "Do you charge any fees for consultation?",
  "Can I get expert guidance for NRI investments?",
  "How do I schedule a site visit or consultation?",
  "What documents are required to book a property?",
];