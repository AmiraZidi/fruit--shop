import React from "react";
import { useSelector } from "react-redux";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";

function Commande() {
  const commandes = useSelector((state) => state.commande.commandeList);
  console.log(commandes);
  return (
    <div className="commande-table">
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>User Name</th>
            <th>Product Name</th>
            <th>Date</th>
            <th>Price</th>
            <th>Status</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {commandes?.map((el) => (
            <tr>
              <td>{el.username}</td>
              <td>{el.productname}</td>
              <td>{el.date}</td>
              <td>{el.price} TND</td>
              <td>
                <Button variant="success">Approved</Button>
              </td>
              <td>
                <Button variant="danger">X</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export default Commande;
