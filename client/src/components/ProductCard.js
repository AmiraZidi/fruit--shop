import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { deleteproduct } from "../redux/productSlice";
import { useDispatch } from "react-redux";
import Editproduct from "./Editproduct";

function ProductCard({ product, ping, setping }) {
  const dispatch = useDispatch();
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img variant="top" src={product?.img} />
      <Card.Body>
        <Card.Title>{product?.title}</Card.Title>
        <Card.Text>
          <p>{product?.description}</p>
          <h3>{product?.price} TND</h3>
        </Card.Text>
        <Button
          variant="warning"
          onClick={() => {
            dispatch(deleteproduct(product?._id));
            setping(!ping);
          }}
        >
          X
        </Button>
        <Editproduct product={product} ping={ping} setping={setping}/>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
