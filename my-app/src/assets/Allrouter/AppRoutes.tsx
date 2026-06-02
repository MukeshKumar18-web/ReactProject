import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../../Pages/Home";
import Products from "../../Pages/Products";
import Cart from "../../Pages/Cart";
import Login from "../../Pages/Login";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;