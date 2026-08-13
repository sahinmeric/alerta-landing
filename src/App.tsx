import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import AlertSimulator from "./components/AlertSimulator";
import Architecture from "./components/Architecture";
import Engineering from "./components/Engineering";
import Hardware from "./components/Hardware";
import TechStack from "./components/TechStack";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <AlertSimulator />
        <Architecture />
        <Hardware />
        <Engineering />
        <TechStack />
      </main>
      <Footer />
    </>
  );
}
