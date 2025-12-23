import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Footer from "./components/Footer";
import About from "./components/About";
import Contact from "./components/Contact";
import Layout from "./components/Layout";
import Nested1 from "./components/Nested1";
import AmazonUi from "./components/AmazonUi";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route path="" element={<Home />}/>           
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />   
            <Route path="/amazon" element={<AmazonUi />} />
          </Route>
          <Route path="/nested1" element={<Nested1 />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
