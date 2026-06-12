import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Navbar } from "./components/Pages/Navbar.jsx";
import { Home } from "./components/Pages/Home.jsx";
import { About } from "./components/Pages/About.jsx";
import { Product } from "./components/Pages/Product.jsx";
import { Contact } from "./components/Pages/Contact.jsx";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/product" element={<Product />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;