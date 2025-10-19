import { Container, Navbar } from "react-bootstrap";
import Nav from "react-bootstrap/Nav";
import { Link, NavLink } from "react-router-dom";
import { useEffect, useRef } from "react";
import "./Header.css";

const Header = () => {
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const el = navRef.current;
      if (!el) return;
      if (window.scrollY > 8) {
        el.classList.add("scrolled");
      } else {
        el.classList.remove("scrolled");
      }
    };

    // run once to set initial state
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Navbar expand="lg" className="app-navbar" role="navigation" ref={navRef}>
        <Container>
          <Navbar.Brand as={Link} to="/" className="brand">
            <span className="brand-icon" aria-hidden="true">
              {/* Boxed logo (white outline) with 'ems' text inside - codecademy-style */}
              <svg
                width="52"
                height="36"
                viewBox="0 0 120 80"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="logo"
              >
                <rect
                  x="6"
                  y="10"
                  width="76"
                  height="60"
                  rx="6"
                  stroke="#FFFFFF"
                  strokeWidth="8"
                  fill="transparent"
                />
                <text
                  x="44"
                  y="52"
                  textAnchor="middle"
                  fontFamily="Helvetica, Arial, sans-serif"
                  fontWeight="700"
                  fontSize="34"
                  fill="#FFFFFF"
                >
                  ems
                </text>
              </svg>
            </span>
            <span className="brand-text">Employee Management System</span>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="main-navbar-collapse" />
          <Navbar.Collapse id="main-navbar-collapse">
            <Nav className="ms-auto nav-links" as="ul">
              <li>
                <Nav.Link
                  as={NavLink}
                  to="/"
                  end
                  className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                  }
                >
                  Employees
                </Nav.Link>
              </li>
              <li>
                <Nav.Link
                  as={NavLink}
                  to="/employee"
                  className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                  }
                >
                  Add Employee
                </Nav.Link>
              </li>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};

export default Header;
