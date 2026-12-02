import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark custom-navbar">
      <div className="container d-flex flex-wrap justify-content-between align-items-center">

        <NavLink to="/" className="navbar-brand">
          KAPE MUNDO
        </NavLink>

        <div className="navigation-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>

      </div>
    </nav>
  )
}

export default Navbar