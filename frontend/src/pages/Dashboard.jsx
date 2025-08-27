import { useEffect } from "react";
import { Container, Row, Col, Card, Button, Nav } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("username")) {
      navigate("/login");
    }
  });

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <Container fluid className="p-0">
      <Row className="g-0">
        <Col
          md={3}
          lg={2}
          className="vh-100 d-flex flex-column p-3"
          style={{
            background: "linear-gradient(to bottom, #0f2027, #203a43, #2c5364)",
            color: "#fff",
          }}
        >
          <h3 className="text-center mb-4">My Dashboard</h3>
          <Nav className="flex-column">
            <Nav.Link href="#" className="text-white mb-2">
              🏠 Home
            </Nav.Link>
            <Nav.Link href="#" className="text-white mb-2">
              👤 Profile
            </Nav.Link>
            <Nav.Link href="#" className="text-white mb-2">
              ⚙️ Settings
            </Nav.Link>
            <Nav.Link href="#" onClick={logout} className="text-white">
              🚪 Logout
            </Nav.Link>
          </Nav>
        </Col>

        <Col md={9} lg={10} className="p-4">
          <h2 className="mb-4" style={{ color: "#203a43" }}>
            Welcome Back, {localStorage.getItem("username")} 👋
          </h2>

       

          <Card className="p-4 shadow rounded-4">
            <h4 style={{ color: "#2c5364" }}>Recent Activity</h4>
           
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;
