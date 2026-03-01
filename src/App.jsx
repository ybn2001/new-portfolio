import { BrowserRouter as Router } from "react-router-dom";
import Hero from "./Hero";
import Skills from "./Skills";
import Contact from "./Contact";
import Navbar from "./Navbar";
import Footer from "./Footer";

function App() {
  return (
    <Router>
      <div className="bg-zinc-950">
        <Navbar />
        <main>
          <Hero />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;