import { connection } from "next/server";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import HomeSections from "@/components/sections/HomeSections";
import TrustedDevelopers from "@/components/sections/TrustedDevelopers";

export default async function HomePage() {
  await connection(); // render on every request (SSR)

  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustedDevelopers />
        <HomeSections />
      </main>
      <Footer />
    </>
  );
}