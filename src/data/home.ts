const img = (n: string) => `/images/img-${n}.webp`;
const card = (title: string, image: string, text = "") => ({ title, image: img(image), text });

export const projects = [
  card("Samsara Vilasa 2.0", "015", "Sector 63, Gurgaon · ₹4.97 Cr* onwards"),
  card("Ace The Nest Noida", "017", "Greater Noida · ₹55 Lakhs* onwards"),
  card("M3M Capital Gurgaon", "019", "Sector 113, Gurugram · ₹2.93 Cr* onwards"),
  card("Emaar Urban Oasis", "020", "Sector 71, Gurgaon · ₹4 Cr* onwards"),
];
export const markets = [card("Gurgaon", "025"), card("Noida", "026"), card("Pune", "027"), card("Mumbai", "028"), card("Bangalore", "029")];
export const insights = [
  card("Regional Plan 2041: A New Era for NCR", "035"),
  card("What Really Determines Real Estate Returns Today", "037"),
  card("Jewar Airport Inaugurated", "039"),
  card("North Chennai’s New Momentum", "041"),
];
export const awards = [
  card("Excellent Iconic Real Estate Consultancy", "047"),
  card("Excellence in Real Estate Consultancy (2025)", "048"),
  card("Emerging Proptech Brand of the Year", "049"),
  card("Excellence in Real Estate Advisory Services (2024)", "051"),
];
export const offices = [
  card("Noida HQ", "071"), card("Gurgaon", "073"), card("Dubai", "074"), card("Mumbai", "075"),
  card("Pune", "076"), card("Bangalore", "072"), card("Hyderabad", "077"), card("Kolkata", "078"),
];
export const stories = [card("Rahul & Neha Malhotra", "080"), card("Vikram Mehta", "081"), card("Rahul Sharma", "082"), card("Rajeev Mehta", "083")];
export const events = [card("Investor Meet", "084"), card("Milestone Celebration", "085"), card("Team Gathering", "086"), card("Property Expo", "087")];
export const steps = [
  card("01 Select Property", "098", "Browse verified properties and choose what fits your budget."),
  card("02 Meet Our Expert", "090", "Get expert advice to make the right decision."),
  card("03 Visit Property", "095", "Schedule a visit and experience the property."),
  card("04 Loan Assistance", "089", "We help you find the right home loan."),
  card("05 Book Your Home", "091", "Complete the paperwork with our support."),
  card("06 Customer Support", "093", "We are here to help even after your purchase."),
];
export const reasons = ["Verified Network", "Strategic Advisory", "Research-Led Insights", "End-to-End Assistance"];
export const values = ["Integrity", "Accountability", "Client Commitment", "Excellence"];
export const stats = ["8 Experience Centres", "200+ Investment Advisors", "5,000+ Client Meetings", "Pan India Presence"];
export const faqs = [
  "How does InvestoXpert help me choose the right property?",
  "Do you charge any fees for consultation?",
  "Can I get expert guidance for NRI investments?",
  "How do I schedule a site visit or consultation?",
  "What documents are required to book a property?",
];