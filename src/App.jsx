import Home from "./components/Home";
import Navbar from "./components/Navbar";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

const App = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0b0b0a] text-[#eeeae2] selection:bg-[#dfff00] selection:text-[#0b0b0a]">
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <div className="relative">
        <div className="page-grid pointer-events-none absolute inset-0" />
        <div className="relative px-5 md:px-10 lg:px-16">
          <Router>
            <Navbar />
            <main id="main" tabIndex={-1}>
              <Routes>
                <Route exact path="/" element={<Home />} />
              </Routes>
            </main>
          </Router>
        </div>
      </div>
    </div>
  );
};

export default App;
