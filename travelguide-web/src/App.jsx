import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DestinationDetail from "./pages/DestinationDetail";
import Kuliner from "./pages/Kuliner";
import Video from "./pages/Video";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/destination/:id" element={<DestinationDetail />} />
      <Route path="/kuliner" element={<Kuliner />} />
      <Route path="/video" element={<Video />} />
    </Routes>
  );
}

export default App;
