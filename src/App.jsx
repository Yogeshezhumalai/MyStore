import { BrowserRouter,Routes,Route } from "react-router-dom";
import Navbar from './components/nav-bar';
import Home from './pages/Home'
import Products from "./pages/products";
import About from "./pages/About";
import Contact from "./pages/contact";
function App(){
  return(
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/Mystore" element={<Home />} />
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products/>}/>
      <Route path="/About" element={<About/>}/>
      <Route path="/contact" element={<Contact/>}/>
    </Routes>
    </BrowserRouter>
  );
}
export default App