import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import HomeLayout from "./components/HomeLayout";
import Home from "./pages/Home";
import CartPage from "./pages/CartPage";
import ReciptPage from "./pages/ReciptPage";
import { Toaster } from "sonner";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Routes>
        <Route element={<HomeLayout />}>
          <Route index element={<Home />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/bill" element={<ReciptPage />} />
        </Route>
      </Routes>
      <Toaster/>
    </>
  );
}

export default App;
