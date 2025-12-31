import { Routes, Route } from "react-router-dom";
import Intro from "./Pages/Intro";
import Loader from "./Pages/Loder";
import Reveal from "./Pages/Reveal";
import Card from "./Pages/Card";
import Final from "./Pages/Final";

export default function App() {
  return (
    <div className="min-h-screen bg-darkBg text-white">
      <Routes>
        <Route path="/" element={<Intro />} />
        <Route path="/loading" element={<Loader />} />
        <Route path="/reveal" element={<Reveal />} />
        <Route path="/card" element={<Card />} />
        <Route path="/final" element={<Final />} />
      </Routes>
    </div>
  );
}
