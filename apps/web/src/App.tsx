import { Routes, Route } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { CityPage } from "./pages/CityPage";
import { Layout } from "./components/Layout";

export default function App() {
  return (
    
    
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/city/:id" element={<CityPage />} />
      </Route>
    </Routes>
  );
}