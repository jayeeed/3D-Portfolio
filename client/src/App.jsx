import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Fit from "./components/Fit";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Work from "./components/Work";

const App = () => (
  <>
    <a href="#main" className="skip">
      Skip to content
    </a>
    <Header />
    <main id="main">
      <Hero />
      <Fit />
      <Work />
      <Experience />
      <Contact />
    </main>
    <Footer />
  </>
);

export default App;
