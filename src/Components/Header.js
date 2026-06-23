import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Packages from "./Packages";
import Gallery from "./Gallery";
import "./Header.css"
function Header(){
    return(
        <BrowserRouter>

      <div>

        {/* Navbar */}

        <ul className="navbar">

          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/about">About</Link>
          </li>

          <li>
            <Link to="/packages">Packages</Link>
          </li>

          <li>
            <Link to="/gallery">Gallery</Link>
          </li>

          <li>
            <Link to="/contact">Contact</Link>
          </li>

        </ul>

        {/* Routes */}

        <Routes>

          <Route
            exact
            path='/'
            element={<Home />}
          ></Route>

          <Route
            exact
            path='/about'
            element={<About />}
          ></Route>

          <Route
            exact
            path='/packages'
            element={<Packages />}
          ></Route>

          <Route
            exact
            path='/gallery'
            element={<Gallery />}
          ></Route>

          <Route
            exact
            path='/contact'
            element={<Contact />}
          ></Route>

        </Routes>

      </div>

    </BrowserRouter>
    )
}
export default Header;