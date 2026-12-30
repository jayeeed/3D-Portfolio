import { lazy, Suspense } from "react";
import { BrowserRouter } from "react-router-dom";

import {
  About,
  Contact,
  Experience,
  Hero,
  Navbar,
  Sidebar,
  Footer,
  Chatbot,
} from "./components";

const StarsCanvas = lazy(() => import("./components/canvas/Stars"));

const App = () => {
  return (
    <BrowserRouter>
      <div className="relative z-0 bg-primary">
        <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
          <Navbar />
          <Hero />
        </div>
        <Sidebar />
        <About />
        <Experience />
        {/* <Projects /> */}
        {/* <Blogs /> */}
        {/* <Feedbacks /> */}
        <div className="relative z-0">
          <Contact />
          <Suspense fallback={null}>
            <StarsCanvas />
          </Suspense>
        </div>
        <Footer />
        <Chatbot />
      </div>
    </BrowserRouter>
  );
};

export default App;
