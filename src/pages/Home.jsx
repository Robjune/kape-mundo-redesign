import { Link } from 'react-router-dom'
import coffeeBanner from '../assets/coffee-banner.jpg'
import ProductCard from '../components/ProductCard'
import products from '../data/products'

function Home() {
  return (
    <>
      <section
        className="hero-section"
        style={{
          backgroundImage: `linear-gradient(
            rgba(0, 0, 0, 0.60),
            rgba(0, 0, 0, 0.60)
          ), url(${coffeeBanner})`
        }}
      >
        <div className="container text-center">
          <p className="hero-subtitle">
            CELEBRATING PHILIPPINE COFFEE
          </p>

          <h1>Welcome to Kape Mundo</h1>

          <p className="hero-description">
            Discover the rich flavors of Philippine coffee
            and enjoy a satisfying brew in every cup.
          </p>

          <Link to="/products" className="btn btn-dark btn-lg mt-3">
            Explore Our Coffee
          </Link>
        </div>
      </section>

      <section className="container py-5 text-center">
        <h2>Experience Philippine Coffee</h2>

        <div className="section-divider"></div>

        <p className="mx-auto" style={{ maxWidth: '750px' }}>
          At Kape Mundo, we celebrate the unique flavors
          of Philippine coffee. Explore our selection of
          coffee blends and discover the perfect coffee
          for your everyday routine.
        </p>

        <Link to="/about" className="btn btn-outline-dark mt-2">
          Learn More About Us
        </Link>
      </section>

      <section className="featured-section py-5">
        <div className="container">
          <h2 className="text-center">Featured Coffee</h2>

          <div className="section-divider"></div>

          <p className="text-center mb-4">
            Discover our selection of coffee blends.
          </p>

          <div className="row g-4">
            {products.slice(0, 3).map((product) => (
              <div
                className="col-12 col-md-4"
                key={product.id}
              >
                <ProductCard
                  name={product.name}
                  price={product.price}
                  description={product.description}
                  image={product.image}
                />
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <Link to="/products" className="btn btn-dark">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      <section className="container py-5 text-center">
        <h2>Find Your Perfect Brew</h2>

        <div className="section-divider"></div>

        <p>
          Have questions about our coffee?
          We would love to hear from you.
        </p>

        <Link to="/contact" className="btn btn-dark">
          Contact Us
        </Link>
      </section>
    </>
  )
}

export default Home