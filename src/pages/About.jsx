import coffeeBanner from '../assets/coffee-banner.jpg'
import manager from '../assets/manager.jpg'
import barista from '../assets/barista.jpg'
import marketing from '../assets/marketing.jpg'

function About() {
  return (
    <>
      <section className="about-header text-center">
        <div className="container">
          <h1>About Kape Mundo</h1>
          <p>Discover our passion for Philippine coffee.</p>
        </div>
      </section>

      <section className="container py-5">
        <div className="row align-items-center g-5">
          <div className="col-12 col-md-6">
            <img
              src={coffeeBanner}
              alt="Coffee beans"
              className="about-image img-fluid"
            />
          </div>

          <div className="col-12 col-md-6">
            <h2>Our Story</h2>

            <p>
              Kape Mundo celebrates the rich flavors and
              culture of Philippine coffee. We believe
              every cup offers an opportunity to appreciate
              the quality and unique characteristics of
              locally grown coffee beans.
            </p>

            <p>
              Our goal is to share our passion for coffee
              with customers by offering a selection of
              flavorful coffee blends for their everyday
              enjoyment.
            </p>
          </div>
        </div>
      </section>

      <section className="featured-section py-5">
        <div className="container">
          <div className="row g-4">

            <div className="col-12 col-md-6">
              <div className="card h-100 p-5 text-center">
                <h2>Our Mission</h2>
                <div className="section-divider"></div>
                <p>
                  To provide an enjoyable coffee experience
                  and promote Philippine coffee through
                  quality products and customer satisfaction.
                </p>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <div className="card h-100 p-5 text-center">
                <h2>Our Vision</h2>
                <div className="section-divider"></div>
                <p>
                  To become a trusted coffee brand that
                  inspires more people to discover and
                  appreciate Philippine coffee.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="container py-5 text-center">
        <h2>Meet Our Team</h2>

        <div className="section-divider"></div>

        <p className="mb-5">
          The people behind our passion for coffee.
        </p>

        <div className="row g-4">

          <div className="col-12 col-md-4">
            <div className="card h-100 p-4">
<img
  src={manager}
  alt="Management Team"
  className="team-photo manager-photo"
/>              <h4>Robjune Tayag</h4>
<h6>Founder & Manager</h6>
              <p>
                Oversees business operations and
                development.
              </p>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="card h-100 p-4">
              <img
  src={barista}
  alt="Head Barista"
  className="team-photo james-photo"
/>
              <h4>James Ivan Alarcon</h4>
<h6>Head Barista</h6>
              <p>
                Focuses on coffee selection,
                preparation, and quality.
              </p>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="card h-100 p-4">
              <img
  src={marketing}
  alt="Marketing Manager"
  className="team-photo"
/>
              <h4>Olav Izahk Garcia
              </h4>
<h6>Marketing Manager</h6>
              <p>
                Assists customers with inquiries
                and product information.
              </p>
            </div>
          </div>

        </div>
      </section>
    </>
  )
}

export default About