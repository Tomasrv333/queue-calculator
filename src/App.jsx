import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import MM1 from "./pages/MM1";
import MMS from "./pages/MMS";
import About from "./pages/About";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="grow px-2 py-12">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mm1" element={<MM1 />} />
          <Route path="/mms" element={<MMS />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </div>
  );
}
