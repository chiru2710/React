//unorder list component
// function UnorderList(){
//   return(
//   <ul>
//     <li>Apple</li>
//     <li>Mango</li>
//     <li>Banan</li>
//     <li>Grapes</li>
//   </ul>
//   )
// }
// function OrderList(){
//   return(
//     <ol>
//       <li>Cricket</li>
//       <li>FootBoll</li>
//       <li>Tennis</li>
//       <li>VollyBoll</li>
//     </ol>
//   )
// }
// export {UnorderList,OrderList};


// feteching data
// fetching data
import { useEffect, useState } from "react";
import "./App.css";
import modulestyle from "./App.module.css";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className={modulestyle.container}>
      <h1 className={modulestyle.heading}>Fake Store Products</h1>

      <div className={modulestyle.cardGrid}>
        {data.map((item) => (
          <Card key={item.id} style={{ width: "18rem" }}>
            <Card.Img
              variant="top"
              src={item.image}
              style={{ height: "200px", objectFit: "contain" }}
            />
            <Card.Body>
              <Card.Title>{item.title.slice(0, 40)}...</Card.Title>
              <Card.Text>
                ₹ {item.price}
              </Card.Text>
              <Button variant="primary">Buy Now</Button>
            </Card.Body>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default App;
