import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-4 py-3">
      <h2 className="navbar-brand">Kape Mundo</h2>

      <div className="d-flex flex-wrap gap-4">
        <Link to="/" className="text-white">Home</Link>
        <Link to="/about" className="text-white">About</Link>
        <Link to="/products" className="text-white">Products</Link>
        <Link to="/contact" className="text-white">Contact</Link>
      </div>
    </nav>
  )
}

export default Navbar