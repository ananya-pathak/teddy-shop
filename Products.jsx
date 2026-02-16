const Products = () => {
  const teddies = [
    { id: 1, name: "Pink Teddy", price: "₹799" },
    { id: 2, name: "Brown Teddy", price: "₹999" },
    { id: 3, name: "White Teddy", price: "₹699" },
  ];

  return (
    <section className="products">
      <h3>Our Teddies</h3>
      <div className="product-grid">
        {teddies.map((teddy) => (
          <div key={teddy.id} className="card">
            <div className="img-box">🧸</div>
            <h4>{teddy.name}</h4>
            <p>{teddy.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
