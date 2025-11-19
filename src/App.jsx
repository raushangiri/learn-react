// App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";

import Home from "./component/Home";
import About from "./component/About";
import Footer from "./component/Footer";
import Navbar from "./component/Navbar";
import RegisterPage from "./component/register";
import Contact from "./component/Contact";
import Services from "./component/Services";
import Appointment from "./component/Appointment";
import Doctors from "./component/Doctors";
import Login from "./component/Login";
import Privacy from "./component/Privacy";
import Terms from "./Terms";




function App() {
  return (
    <Router>
     <Navbar/>
     
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Services" element={<Services />} />
          <Route path="/Appointment" element={<Appointment/>}/>
          <Route path="/Doctors" element={<Doctors />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/Privacy" element={<Privacy />} />
          <Route path="/Terms" element={<Terms />} />

        </Routes>
      <Footer/>
    </Router>
  );
}

export default App;
