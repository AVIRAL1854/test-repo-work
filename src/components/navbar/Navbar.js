import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import logo from "../../images/logo/logo.png";
import { Button } from "react-bootstrap";
import { useTheme } from "../../contexts/ThemeContext";
import "bootstrap/dist/css/bootstrap.min.css";
import "./navbar.css";

function NavBar() {
  const { isDark, toggleTheme } = useTheme();
  return (
    <Navbar expand="lg" className="py-3">
      <Container>
        <Navbar.Brand href="/" className="me-lg-5">
          <img
            className={`logo ${!isDark ? "invert-image-color" : ""}`}
            src={logo}
            alt="logo"
          />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav className="me-auto my-2 my-lg-0" navbarScroll>
            <Nav.Link href="/properties" className="changeTextColor">
              Marketplace
            </Nav.Link>
            <Nav.Link href="/about" className="px-lg-3 changeTextColor">
              About Us
            </Nav.Link>
            <Nav.Link href="/developers" className="changeTextColor">
              Developers
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
        <div className="d-flex align-items-center order">
          <span className="line d-lg-inline-block d-none "></span>
          <i
            className={` fa-heart ${
              isDark ? "heart-dark fa-regular" : "heart-light fa-solid"
            }`}
          ></i>

          <Button
            variant="primary"
            className="btn-primary d-none d-lg-inline-block"
          >
            Connect Wallet
          </Button>
        </div>
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDark ? "☀️" : "🌙"}
        </button>
      </Container>
    </Navbar>
  );
}

export default NavBar;
