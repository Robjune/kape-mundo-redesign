import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="custom-footer">
      <div className="container">
        <div className="row g-4">

          <div className="col-12 col-md-4">
            <h4>KAPE MUNDO</h4>
            <p>
              Celebrating Philippine coffee through rich
              flavors and enjoyable coffee experiences.
            </p>
          </div>

          <div className="col-12 col-md-4">
            <h5>Quick Links</h5>

            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/about">About Us</Link>
              <Link to="/products">Our Products</Link>
              <Link to="/contact">Contact Us</Link>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <h5>Customer Support</h5>
            <p>Philippines</p>
            <p>Monday - Saturday</p>
            <p>9:00 AM - 6:00 PM</p>

            <Link to="/contact" className="footer-contact">
              Send us a message
            </Link>
          </div>

        </div>

        <hr />

        <div className="text-center">
          <p className="mb-0">
            © {new Date().getFullYear()} Kape Mundo.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer