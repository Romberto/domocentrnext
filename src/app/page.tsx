import type { Metadata } from "next";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Technologies from "@/components/Technologies";
import Advantages from "@/components/Advantages";
import Process from "@/components/Process";
import LeadForm from "@/components/LeadForm";
import Footer from "@/components/Footer";
import { siteDescription, siteTitle } from "@/lib/site";

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Technologies />
        <Advantages />
        <Process />
        <LeadForm />
      </main>
      <Footer />
    </>
  );
}
