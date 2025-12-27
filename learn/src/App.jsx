import { Routes, Route } from "react-router-dom";
import Sign from "./components/Sign";
import Home from "./pages/Home";
import ProtectRoute from "./components/ProtectRoute";
import PublicRoute from "./components/PublicRoute";
import Login from "./components/Login";


function App() {
  return (
    <Routes>
      <Route path="/signup" element={
        <PublicRoute>
          <Sign/>
          </PublicRoute>
      } />
      <Route path="/login" element={
        <PublicRoute>
          <Login/>
          </PublicRoute>
      } />
      <Route path="/" element={
        <ProtectRoute>
          <Home/>
        </ProtectRoute>
      } />
    </Routes>
  );
}

export default App;


