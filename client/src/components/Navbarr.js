import React from "react";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link } from 'react-router-dom';

function Navbarr() {
  return (
    <Navbar expand="lg" style={{ backgroundColor: "#0d7a52" }}>
      <Container fluid className="bigbarr">
        <Navbar.Brand href="#">
          <img src="//greenbee-1.myshopify.com/cdn/shop/files/logo_200x.png?v=1613554760" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll" className="navitems ">
          <Form className="d-flex" style={{marginLeft:"100px"}}>
            <Form.Control
              type="search"
              placeholder="ENTER YOUR KEYWORD"
              className="me-2"
              aria-label="Search"
            />
            <Button className="searchbttn">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                x="0px"
                y="0px"
                width="100"
                height="100"
                viewBox="0 0 50 50"
              >
                <path d="M 21 3 C 11.621094 3 4 10.621094 4 20 C 4 29.378906 11.621094 37 21 37 C 24.710938 37 28.140625 35.804688 30.9375 33.78125 L 44.09375 46.90625 L 46.90625 44.09375 L 33.90625 31.0625 C 36.460938 28.085938 38 24.222656 38 20 C 38 10.621094 30.378906 3 21 3 Z M 21 5 C 29.296875 5 36 11.703125 36 20 C 36 28.296875 29.296875 35 21 35 C 12.703125 35 6 28.296875 6 20 C 6 11.703125 12.703125 5 21 5 Z"></path>
              </svg>
            </Button>
          </Form>
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: "100px" }}
            navbarScroll
          >
            <Nav.Link href="#action1"><Link to="/" style={{textDecoration:"none", color:"white", marginLeft:"350px"}}>Home</Link></Nav.Link>
            <Nav.Link href="#action2"><Link to="/commande" style={{textDecoration:"none", color:"white"}}>Dashboard</Link></Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navbarr;
