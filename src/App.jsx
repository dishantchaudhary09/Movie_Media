import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CollectionPages from "./pages/CollectionPages";

function App() {
  return (
    <div className="min-h-screen w-full bg-gray-950 text-white">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/Movie_Media" element={<HomePage />} />
        <Route path="/CollectionPages" element={<CollectionPages />} />
      </Routes>
    </div>
  );
}

export default App;
