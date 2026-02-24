export default function ProductCard({ name, price, inStock }) {
    return (
       <div style={{ border: "1px solid black", padding: "10px", width: "200px" }}>
      
      <h3>{name}</h3>
      <p>Price: ₹{price}</p>

      {inStock ? 
        <p style={{ color: "green" }}>Available</p>
      : 
        <p style={{ color: "red" }}>Out of Stock</p>
      }


    </div>
    )
}