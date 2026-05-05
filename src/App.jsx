import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import VideoSection from "./components/VideoSection";
import PlanetsGrid from "./components/PlanetsGrid";
import PlanetCard from "./components/PlanetCard";
import DataTable from "./components/DataTable";
import ContactForm from "./components/ContactForm";

import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Hero />
      <Navbar />
      <VideoSection />
      <PlanetsGrid />
      <PlanetCard />
      <DataTable />
      <ContactForm />
    </>
  );
}

export default App;
