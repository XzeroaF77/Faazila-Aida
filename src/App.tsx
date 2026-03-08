import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Salary from "./pages/Salary";
import TaxGuide from "./pages/TaxGuide";
import Quiz from "./pages/Quiz";
import Videos from "./pages/Videos";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="salary" element={<Salary />} />
          <Route path="tax" element={<TaxGuide />} />
          <Route path="quiz" element={<Quiz />} />
          <Route path="videos" element={<Videos />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
