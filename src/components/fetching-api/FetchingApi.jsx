import  { useEffect, useState } from "react";

const FetchingApi = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Error fetching data ", error);
        setLoading(false);
      });
  }, []);



  if (loading) {
    <p>Loading...</p>
    
  }

  return <div className="products">
      {products.map((product) => {
        return(
           <div key={product.id} className="product">
          <div>
            <img src={product.image} alt="" />
          </div>
          <h3>Name :{product.title}</h3>
          <p>Category :{product.category}</p>
          <p>Price: {product.price}</p>
        </div>
        );
       
      })}
    </div>
  ;
};

export default FetchingApi;
