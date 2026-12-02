import ProductCard from '../components/ProductCard'
import products from '../data/products'

function Products() {
  return (
    <div className="container py-5">
      <h1>Our Products</h1>
      <p>Explore our selection of Philippine coffee.</p>

      <div className="row g-4 mt-3">
        {products.map((product) => (
          <div className="col-12 col-md-4" key={product.id}>
            <ProductCard
              name={product.name}
              price={product.price}
              description={product.description}
              image={product.image}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Products