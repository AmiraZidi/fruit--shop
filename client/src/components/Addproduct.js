import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import { addproduct } from "../redux/productSlice";
import { useDispatch } from "react-redux";

function Addproduct({ ping, setping }) {
  const [show, setShow] = useState(false);
  const dispatch = useDispatch();
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [newproduct, setnewproduct] = useState({
    title: "",
    img: "",
    description: "",
    price: "",
    category: "",
  });
  return (
    <div>
      <Button
        variant="primary"
        onClick={handleShow}
        style={{ marginTop: "20px" }}
      >
        Add Product
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Product</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Product Title</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter product title"
                onChange={(e) =>
                  setnewproduct({ ...newproduct, title: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Product Image</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter product image"
                onChange={(e) =>
                  setnewproduct({ ...newproduct, img: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Product Description</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter product description"
                onChange={(e) =>
                  setnewproduct({ ...newproduct, description: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Product Price</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter product price"
                onChange={(e) =>
                  setnewproduct({ ...newproduct, price: e.target.value })
                }
              />
            </Form.Group>
            <Form.Select
              aria-label="Default select example"
              onChange={(e) =>
                setnewproduct({ ...newproduct, category: e.target.value })
              }
            >
              <option disabled selected>
                category
              </option>
              <option value="fruit">Fruits</option>
              <option value="vegetable">Vegetables</option>
              <option value="juice">Juices</option>
            </Form.Select>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button
            variant="warning"
            onClick={() => {
              handleClose();
              setping(!ping);
              dispatch(addproduct(newproduct));
            }}
          >
            Add
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default Addproduct;
