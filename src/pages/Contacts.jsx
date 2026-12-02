import { useState } from 'react'

function Contacts() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    e.currentTarget.reset()
  }

  return (
    <>
      <section className="about-header text-center">
        <div className="container">
          <h1>Contact Us</h1>
          <p>We would love to hear from you.</p>
        </div>
      </section>

      <section className="container py-5">
        <div className="row g-5">

          <div className="col-12 col-md-5">
            <h2>Get in Touch</h2>

            <p className="mb-4">
              Have questions about our coffee products?
              Feel free to reach out to us.
            </p>

            <div className="card contact-info p-4 mb-3">
              <h5>Our Location</h5>
              <p className="mb-0">Philippines</p>
            </div>

            <div className="card contact-info p-4 mb-3">
              <h5>Business Hours</h5>
              <p className="mb-1">Monday - Saturday</p>
              <p className="mb-0">9:00 AM - 6:00 PM</p>
            </div>

            <div className="card contact-info p-4">
              <h5>Customer Support</h5>
              <p className="mb-0">
                Product inquiries, orders, and general questions.
              </p>
            </div>
          </div>

          <div className="col-12 col-md-7">
            <div className="card contact-form p-4 p-md-5">

              <h2 className="mb-4">Send a Message</h2>

              {submitted && (
                <div className="alert alert-success" role="status">
                  Thank you! Your sample message was submitted.
                </div>
              )}

              <form onSubmit={handleSubmit}>

                <div className="mb-4">
                  <label htmlFor="name" className="form-label">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    className="form-control"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="email" className="form-label">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="form-control"
                    placeholder="Enter your email address"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="subject" className="form-label">
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    className="form-control"
                    placeholder="What is your inquiry about?"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="message" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="message"
                    className="form-control"
                    rows="5"
                    placeholder="Write your message here"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-dark w-100"
                >
                  Send Message
                </button>

                <p className="small mt-3 mb-0">
                  This form is for demonstration purposes only.
                </p>

              </form>
            </div>
          </div>

        </div>
      </section>
    </>
  )
}

export default Contacts