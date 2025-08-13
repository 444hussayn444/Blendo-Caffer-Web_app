import Navbar from "./componenets/Navbar";
import { Routes, Route, useLocation } from "react-router-dom"
import Home from "./pages/home/Home";
import "./index.css"
import Login from "./pages/auth/Login";
import { useEffect, useState } from "react";
import Register from "./pages/auth/Register";
import ResetPassword from "./pages/auth/ResetPassword";
import Shop from "./pages/shop/Shop";
function App() {
  const location = useLocation()
  const [show_nav, setShow_nav] = useState(true);

  // if we are in one of these pathes the we will hide the Navbar from the page
  useEffect(() => {
    if (location.pathname === "/login"
      || location.pathname === "/reset-password"
      || location.pathname === "/register") {
      setShow_nav(false)
    } else {
      setShow_nav(true)

    }
    // it debendes on the pathname abd the bool val of "show_nav" state
  }, [location.pathname, show_nav])

  return (
    <div className="app">
      {show_nav && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Routes>
    </div>

  );
}

export default App;
