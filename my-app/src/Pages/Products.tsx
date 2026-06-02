import Navbar from "../Components/Navbar";

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
    image: "https://via.placeholder.com/250"
  },
  {
    id: 2,
    name: "Mobile",
    price: 25000,
    image: "https://via.placeholder.com/250"
  }
];

function Products() {
  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <div className="row">
          {products.map((item) => (
            <div className="col-md-4 mb-4" key={item.id}>
              <div className="card">
                <img
                  src={item.image}
                  className="card-img-top"
                  alt={item.name}
                />

                <div className="card-body">
                  <h5>{item.name}</h5>
                  <p>₹{item.price}</p>

                  <button className="btn btn-primary">
                    Add To Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Products;