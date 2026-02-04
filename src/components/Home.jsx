import React, { useState } from "react";
import Container from "react-bootstrap/esm/Container";
import { Row, Col, Button } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";

export const Home = () => {
  const [value, setValue] = useState("");
  const [todos, setTodos] = useState([]);

  const add_edit = () => {
    setTodos([...todos, value]);
    setValue("");
  };
  return (
    <>
      <Container className="my-4">
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <InputGroup className="mb-3">
              <Form.Control
                placeholder="Add Todos"
                aria-label="Recipient's username"
                aria-describedby="basic-addon2"
                onChange={(e) => setValue(e.target.value)}
                value={value}
              />
              <Button
                variant="outline-secondary"
                id="button-addon2"
                className="bg-success text-white"
                onClick={() => add_edit()}
              >
                Add
              </Button>
            </InputGroup>
          </Col>
        </Row>
      </Container>
      <Container>
        <Row>
          <Col>
            <h1 className="text-center">Todo Lists</h1>
          </Col>
        </Row>
        {todos.length ? (
          todos.map((todo, i) => {
            return (
              <Row className="justify-content-center" key={i}>
                <Col md={10} lg={8}>
                  {`${i + 1}.  ${todo}`}
                </Col>
              </Row>
            );
          })
        ) : (
          <>
            <Row>
              <Col sm={2} md={3}>
                0
              </Col>
              <Col sm={9} md={8}>
                Enter the Todos
              </Col>
            </Row>
          </>
        )}
      </Container>
    </>
  );
};
