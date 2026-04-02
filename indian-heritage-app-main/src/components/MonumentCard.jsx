function MonumentCard({ monument }) {
  return (
    <div className="card">
      <img src={monument.image} alt={monument.name} />
      <h3>{monument.name}</h3>
      <p><strong>Location:</strong> {monument.location}</p>
      <p>{monument.description}</p>
    </div>
  );
}

export default MonumentCard;