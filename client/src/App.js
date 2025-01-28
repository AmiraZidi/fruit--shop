import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbarr from "./components/Navbarr";
import Home from "./components/Home";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { getproduct } from "./redux/productSlice";
import { getcommande } from "./redux/commandeSlice";
import { Routes, Route } from "react-router-dom";
import Commande from "./components/Commande";

function App() {
  const dispatch = useDispatch();
  const [ping, setping] = useState(false);
  useEffect(() => {
    dispatch(getproduct());
    dispatch(getcommande());
  }, [ping]);

  return (
    <div className="App">
      <Navbarr />
      <Routes>
        <Route path="/" element={<Home ping={ping} setping={setping} />} />
        <Route path="/commande" element={<Commande />} />
      </Routes>
    </div>
  );
}

export default App;
