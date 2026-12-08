import { createFileRoute } from "@tanstack/react-router";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import Ventures from "@/components/site/Ventures";
import Munttron from "@/components/site/Munttron";
import Thesis from "@/components/site/Thesis";
import Method from "@/components/site/Method";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Touch of Midas — O erro vira empresa" },
      {
        name: "description",
        content:
          "Grupo de pessoas que analisa os problemas recorrentes das pessoas e transforma cada um deles em solução. Sempre.",
      },
      { property: "og:title", content: "Touch of Midas — O erro vira empresa" },
      {
        property: "og:description",
        content:
          "Um grupo de pessoas que analisa problemas recorrentes e transforma cada um em solução. Sempre.",
      },
    ],
  }),
  component: HomePage,
});

// PÁGINA INICIAL
// As seções aparecem na ordem em que estão listadas abaixo.
// Para mudar a ordem do site, basta mover as linhas dentro de <main>.
function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Ventures />
        <Munttron />
        <Thesis />
        <Method />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
