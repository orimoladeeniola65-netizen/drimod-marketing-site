import { readFileSync } from "node:fs";
import path from "node:path";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AppSoon from "@/components/sections/AppSoon";
import Buyers from "@/components/sections/Buyers";
import Faq from "@/components/sections/Faq";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import Pricing from "@/components/sections/Pricing";
import Protection from "@/components/sections/Protection";
import Vendors from "@/components/sections/Vendors";
import GridAlign from "@/components/ui/GridAlign";

const legal = (name: string) =>
  readFileSync(path.join(process.cwd(), "src/content/legal", `${name}.html`), "utf8");

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Buyers />
        <Vendors />
        <Protection />
        <Pricing />
        <AppSoon />
        <Faq />
      </main>
      <Footer privacyHtml={legal("privacy")} termsHtml={legal("terms")} />
      <GridAlign />
    </>
  );
}
