import Header from "../HeaderSection/Header";
import Footer from "../footerSection/Footer";
import './About.css';

function About() {
  return (
    <div className="about-page">
      <Header />

      <div className="about-container">
        <h1>About 🎉 Event Organiser</h1>
        <p>
          Welcome to Event Organiser! We help you discover and manage the best events around you.
        </p>

        <section>
          <h2>Our Mission</h2>
          <p>
            Our mission is to provide seamless access to upcoming concerts, festivals, and events, 
            helping event-goers stay updated and enjoy unforgettable experiences.
          </p>
        </section>

        <section>
          <h2>Our Vision</h2>
          <p>
            We aim to become the go-to platform for event management, connecting organizers and attendees 
            through an easy-to-use online platform.
          </p>
        </section>

        <section>
          <h2>Contact Us</h2>
          <p>Email: support@eventorganiser.com</p>
          <p>Phone: +91 123-456-7890</p>
        </section>
      </div>

      <Footer />
    </div>
  );
}

export default About;
