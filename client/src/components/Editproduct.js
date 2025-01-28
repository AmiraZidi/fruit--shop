import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import { editproduct } from "../redux/productSlice";
import { useDispatch } from "react-redux";

function Editproduct({ product , ping, setping }) {
  const [show, setShow] = useState(false);
  const dispatch = useDispatch();
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [edited, setedited] = useState({
    title: product.title,
    img: product.img,
    description: product.description,
    price: product.price,
    category: product.category,
  });
  return (
    <div>
      <Button
        variant="success"
        onClick={handleShow}
        style={{ marginTop: "20px" }}
      >
        Edit 
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Edit {product?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Product Title</Form.Label>
              <Form.Control
                type="text"
                placeholder={product?.title}
                onChange={(e) =>
                  setedited({ ...edited, title: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Product Image</Form.Label>
              <Form.Control
                type="text"
                placeholder={product?.img}
                onChange={(e) =>
                  setedited({ ...edited, img: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Product Description</Form.Label>
              <Form.Control
                type="text"
                placeholder={product?.description}
                edit={true}
                onChange={(e) =>
                  setedited({ ...edited, description: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Product Price</Form.Label>
              <Form.Control
                type="text"
                placeholder={product?.price}
                onChange={(e) =>
                  setedited({ ...edited, price: e.target.value })
                }
              />
            </Form.Group>
            <Form.Select
              aria-label="Default select example"
              onChange={(e) =>
                setedited({ ...edited, category: e.target.value })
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
            variant="success"
            onClick={() => {
              handleClose();
              setping(!ping);
              dispatch(editproduct({id:product?._id ,edited}));
            }}
          >
            Edit
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default Editproduct;
