function ProductCard({ name, price, description, image }) {
  return (
    <div className="card h-100 shadow-sm">
        <img
  src={image}
  alt={name}
  className="card-img-top object-fit-cover"
  style={{ height: '250px' }}
/>
      <div className="card-body">
        <h4 className="card-title">{name}</h4>
        <p className="card-text">{description}</p>
        <h5>₱{price}</h5>
      </div>
    </div>
  )
}

export default ProductCard