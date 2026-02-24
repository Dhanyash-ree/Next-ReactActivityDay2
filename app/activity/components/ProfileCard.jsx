export default function ProfileCard({
  name,
  image,
  role,
  isOnline
}) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", width: "200px" }}>
      
      <img src={image} width="100" />

      <h3>{name}</h3>
      <p>{role}</p>

      <span
        style={{
          height: "10px",
          width: "10px",
          borderRadius: "50%",
          display: "inline-block",
          backgroundColor: isOnline ? "green" : "gray"
        }}
      ></span>

    </div>
  );
}