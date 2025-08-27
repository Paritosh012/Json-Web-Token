import { useState } from "react";
import { Button, Form, Container, Row, Col, Card } from "react-bootstrap";
import BackendUrl from "../utils/BackendUrl";
import axios from "axios";

const SignUp = () => {
  const [input, setInput] = useState({});

  const handleInput = (e) => {
    let { name, value } = e.target;
    setInput((values) => ({ ...values, [name]: value }));
    console.log(input);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let api = `${BackendUrl}signup`;
    let res = await axios.post(api, input);
    alert("You are successfully signed in");
  };

  return (
    <Container
      fluid
      className="d-flex align-items-center justify-content-center "
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        minHeight: "65vh",
      }}
    >
      <Row>
        <Col>
          <Card
            className="p-4 shadow-lg border-0"
            style={{
              width: "25rem",
              borderRadius: "25px",
              background: "linear-gradient(135deg, #fff 0%, #f3e7ff 100%)",
            }}
          >
            <h2 className="text-center mb-4" style={{ color: "#5a3ea8" }}>
              Create Account
            </h2>
            <Form onSubmit={handleSubmit}>
              {/* Name */}
              <Form.Group className="mb-3" controlId="formName">
                <Form.Label style={{ color: "#5a3ea8" }}>Full Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  onChange={handleInput}
                  style={{ borderRadius: "12px" }}
                />
              </Form.Group>

              {/* Email */}
              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label style={{ color: "#5a3ea8" }}>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  onChange={handleInput}
                  style={{ borderRadius: "12px" }}
                />
              </Form.Group>

              {/* Password */}
              <Form.Group className="mb-4" controlId="formPassword">
                <Form.Label style={{ color: "#5a3ea8" }}>Password</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  onChange={handleInput}
                  style={{ borderRadius: "12px" }}
                />
              </Form.Group>

              {/* Button */}
              <div className="d-grid">
                <Button
                  variant="light"
                  size="lg"
                  type="submit"
                  style={{
                    background:
                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "white",
                    border: "none",
                    borderRadius: "15px",
                    fontWeight: "600",
                  }}
                >
                  Sign Up
                </Button>
              </div>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default SignUp;
