import { Link } from 'react-router-dom'
import coffeeBanner from '../assets/coffee-banner.jpg'

function Home() {
  return (
    <div className="container py-5">
      <h1>Welcome to Kape Mundo</h1>
      <p>Your business introduction goes here.</p>

      <img
        src={coffeeBanner}
        alt="Philippine coffee"
        className="img-fluid w-100 rounded object-fit-cover"
        style={{ height: '400px' }}
      />

      <Link to="/products" className="btn btn-dark mt-4">
        Explore Our Coffee
      </Link>
    </div>
  )
}

export default Home