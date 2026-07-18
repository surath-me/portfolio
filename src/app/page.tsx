import { Contact } from "@/components/sections/Contact";
import { Expertise } from "@/components/sections/Expertise";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Story } from "@/components/sections/Story";
import { RevealFooter } from "@/components/ui/RevealFooter";

export default function Home() {
  return (
    <main>
      <RevealFooter footer={<Contact />}>
        <Hero />
        <Projects />
        <Expertise />
        <Story />
      </RevealFooter>
    </main>
  );
}
