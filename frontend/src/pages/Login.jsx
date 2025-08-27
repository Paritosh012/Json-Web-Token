import { useState } from "react";
import { Form, Button, Card, Container } from "react-bootstrap";
import BackendUrl from "../utils/BackendUrl";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [input, setInput] = useState({});
  const navigate = useNavigate();

  const handleInput = (e) => {
    let { name, value } = e.target;
    setInput((values) => ({ ...values, [name]: value }));
    console.log(input);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let api = `${BackendUrl}login`;
    let res = await axios.post(api, input);

    const token = res.data.token;
    localStorage.setItem("token", token);
    navigate("/home");
  };
  return (
    <Container
      fluid
      className="d-flex justify-content-center align-items-center "
      style={{
        background: "linear-gradient(to right, #2c5364, #203a43, #0f2027)",
        minHeight: "65vh",
      }}
    >
      <Card
        className="p-4 shadow-lg rounded-4"
        style={{ width: "400px", backgroundColor: "#ffffffc7" }}
      >
        <h3 className="text-center mb-4" style={{ color: "#2c5364" }}>
          Login
        </h3>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label style={{ color: "#203a43" }}>Email address</Form.Label>
            <Form.Control
              type="email"
              name="email"
              placeholder="Enter email"
              onChange={handleInput}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label style={{ color: "#203a43" }}>Password</Form.Label>
            <Form.Control
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleInput}
            />
          </Form.Group>

          <Button
            variant="dark"
            type="submit"
            className="w-100"
            style={{ backgroundColor: "#2c5364", border: "none" }}
          >
            Login
          </Button>
        </Form>
      </Card>
    </Container>
  );
};

export default Login;
