import { useState } from "react";
import { useRouter } from "next/router";
import { Form, Button, Alert } from "react-bootstrap";
import { useAtom } from "jotai";

import { favouritesAtom } from "@/store";
import { authenticateUser } from "@/lib/authenticate";
import { getFavourites } from "@/lib/userData";
import PageHeader from "@/components/PageHeader";

export default function Login(){

  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [warning, setWarning] = useState("");

  const router = useRouter();

  const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);

  async function updateAtom(){
    setFavouritesList(await getFavourites());
  }

  async function handleSubmit(e){
    e.preventDefault();

    try{

      await authenticateUser(user, password);

      await updateAtom();

      router.push("/");

    }catch(err){

      setWarning(err.message);

    }
  }

  return (
    <>
      <PageHeader text="Login" subtext="Enter your login information below:" />

      <br />

      <Form onSubmit={handleSubmit}>

        <Form.Group>
          <Form.Label>User:</Form.Label>
          <Form.Control
            type="text"
            value={user}
            id="userName"
            name="userName"
            onChange={e => setUser(e.target.value)}
          />
        </Form.Group>

        <br />

        <Form.Group>
          <Form.Label>Password:</Form.Label>
          <Form.Control
            type="password"
            value={password}
            id="password"
            name="password"
            onChange={e => setPassword(e.target.value)}
          />
        </Form.Group>

        <br />

        <Button variant="primary" type="submit">
          Login
        </Button>

      </Form>

      {warning && (
        <>
          <br />
          <Alert variant="danger">
            {warning}
          </Alert>
        </>
      )}

    </>
  );
}