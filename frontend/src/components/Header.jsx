import { Link } from "react-router-dom";
import { Container, Nav, Navbar } from "react-bootstrap";

const Header = () => {
  return (
    <Navbar
      expand="lg"
      style={{ background: "linear-gradient(90deg, #667eea, #764ba2)" }}
    >
      <Container>
        <Navbar.Brand
          as={Link}
          to="/"
          style={{ color: "#FFD700", fontWeight: "bold" }}
        >
          JWT
        </Navbar.Brand>

        <Navbar.Toggle
          aria-controls="basic-navbar-nav"
          style={{ backgroundColor: "#fff" }}
        />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/home" style={{ color: "#fff" }}>
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/signup" style={{ color: "#FFDDC1" }}>
              Sign Up
            </Nav.Link>
            <Nav.Link as={Link} to="/login" style={{ color: "#C1FFD7" }}>
              Login
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
