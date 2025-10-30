import  { useEffect, useState } from "react";

const UsingAsynAwait = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ error, setError]= useState( null)


  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const result = await response.json();
        setProducts(result);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div>
      {loading ? (
        <h2>Loading...</h2>
      ) : (
        products.slice(0, 5).map((product) => {
          return (
            <div key={product.id}>
              <div>
                <img src={product.image} alt={product.title} />
              </div>
              <h3>{product.title}</h3>
              <p>{product.price}</p>
            </div>
          );
        })
      )}
    </div>
  );
};

export default UsingAsynAwait;
