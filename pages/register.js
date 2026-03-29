// pages/register.js
import { useState } from "react";
import { useRouter } from "next/router";
import { Card, Form, Alert, Button } from "react-bootstrap";
import { registerUser } from "@/lib/authenticate";
import PageHeader from "@/components/PageHeader";

export default function Register() {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState(""); // Confirm password
  const [warning, setWarning] = useState("");
  const router = useRouter();

  // Handle form submission
  async function handleSubmit(e) {
    e.preventDefault();
    setWarning("");

    try {
      // Attempt to register the user
      await registerUser(user, password, password2);

      // Redirect to login page after successful registration
      router.push("/login");
    } catch (err) {
      // Show error from API
      setWarning(err.message);
    }
  }

  return (
    <>
        <PageHeader text="Register" subtext="Register for an account:" />
      <Form onSubmit={handleSubmit}>
        <Form.Group>
          <Form.Label>User:</Form.Label>
          <Form.Control
            type="text"
            id="userName"
            name="userName"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            required
          />
        </Form.Group>
        <br />
        <Form.Group>
          <Form.Label>Password:</Form.Label>
          <Form.Control
            type="password"
            id="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </Form.Group>
        <br />
        <Form.Group>
          <Form.Label>Confirm Password:</Form.Label>
          <Form.Control
            type="password"
            id="password2"
            name="password2"
            value={password2}
            onChange={(e) => setPassword2(e.target.value)}
            required
          />
        </Form.Group>
        <br />
        <Button variant="primary" className="pull-right" type="submit">
          Register
        </Button>
      </Form>
      {warning && (
        <>
          <br />
          <Alert variant="danger">{warning}</Alert>
        </>
      )}
    </>
  );
}