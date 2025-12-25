import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../HeaderSection/Header";
import Footer from "../FooterSection/Footer";
import axios from "axios";
import styles from "./Home.module.css";

/* ================= STAR RATING ================= */
const StarRating = ({ rating = 0, reviewCount = 0 }) => {
  const filledStars = Math.floor(rating);

  return (
    <div className={styles.rating}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={
            star <= filledStars
              ? `${styles.star} ${styles.filled}`
              : styles.star
          }
        >
          ★
        </span>
      ))}
      <span className={styles.ratingValue}>{rating.toFixed(1)}</span>
      <span className={styles.reviewCount}>({reviewCount} reviews)</span>
    </div>
  );
};

function Home() {
  const [sliderImages, setSliderImages] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [pastEvents, setPastEvents] = useState([]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [upcomingIndex, setUpcomingIndex] = useState(0);
  const [pastIndex, setPastIndex] = useState(0);

  useEffect(() => {
    axios.get("http://localhost:3000/app/galaryimage")
      .then(res => setSliderImages(res.data))
      .catch(console.error);

    axios.get("http://localhost:3000/app/upcomingevents")
      .then(res => setUpcomingEvents(res.data))
      .catch(console.error);

    axios.get("http://localhost:3000/app/pastevents")
      .then(res => setPastEvents(res.data))
      .catch(console.error);
  }, []);

  const slideLeft = (setIndex) => {
    setIndex(prev => (prev === 0 ? 0 : prev - 1));
  };

  const slideRight = (setIndex, length) => {
    setIndex(prev => (prev >= length - 4 ? prev : prev + 1));
  };

  return (
    <div className={styles.homeContainer}>
      <Header />

      {/* ================= MAIN SLIDER ================= */}
      <div className={styles.carousel}>
        <button
          className={`${styles.arrow} ${styles.left}`}
          onClick={() =>
            setCurrentIndex(prev =>
              prev === 0 ? sliderImages.length - 1 : prev - 1
            )
          }
        >
          &lt;
        </button>

        <div className={styles.slide}>
          {sliderImages.length > 0 && (
            <img src={sliderImages[currentIndex]} alt="slide" />
          )}
        </div>

        <button
          className={`${styles.arrow} ${styles.right}`}
          onClick={() =>
            setCurrentIndex(prev =>
              prev === sliderImages.length - 1 ? 0 : prev + 1
            )
          }
        >
          &gt;
        </button>
      </div>

      {/* ================= UPCOMING EVENTS ================= */}
      <section className={styles.upcomingEvents}>
        <h2>Upcoming Events</h2>

        <div className={styles.upcomingCarousel}>
          <button
            className={`${styles.arrow} ${styles.left}`}
            onClick={() => slideLeft(setUpcomingIndex)}
          >
            &lt;
          </button>

          <div
            className={styles.upcomingTrack}
            style={{ transform: `translateX(-${upcomingIndex * 240}px)` }}
          >
            {upcomingEvents.map(event => (
              <div className={`${styles.eventCard} ${styles.hoverCard}`} key={event._id}>
                <img src={event.image} alt={event.name} />

                <div className={styles.hoverOverlay}>
                  <Link
                    to={`/event/${event._id}`}
                    // target="_blank"
                    rel="noopener noreferrer"
                    className={styles.viewMoreBtn}
                  >
                    View More
                  </Link>
                </div>

                <div className={styles.eventInfo}>
                  <h3>{event.name}</h3>
                  <p>{new Date(event.date).toDateString()}</p>
                  <span className={styles.eventType}>{event.type}</span>
                </div>
              </div>
            ))}
          </div>

          <button
            className={`${styles.arrow} ${styles.right}`}
            onClick={() => slideRight(setUpcomingIndex, upcomingEvents.length)}
          >
            &gt;
          </button>
        </div>
      </section>

      {/* ================= PAST EVENTS ================= */}
      <section className={styles.pastEvents}>
        <h2>Past Events</h2>

        <div className={styles.pastCarousel}>
          <button
            className={`${styles.arrow} ${styles.left}`}
            onClick={() => slideLeft(setPastIndex)}
          >
            &lt;
          </button>

          <div
            className={styles.pastTrack}
            style={{ transform: `translateX(-${pastIndex * 240}px)` }}
          >
            {pastEvents.map(event => (
              <div className={styles.eventCard} key={event._id}>
                <img src={event.image} alt={event.name} />

                <div className={styles.eventInfo}>
                  <h3>{event.name}</h3>
                  <p>{new Date(event.date).toDateString()}</p>
                  <span className={styles.eventType}>{event.type}</span>

                  <StarRating
                    rating={event.rating}
                    reviewCount={event.reviewCount}
                  />
                </div>
              </div>
            ))}
          </div>

          <button
            className={`${styles.arrow} ${styles.right}`}
            onClick={() => slideRight(setPastIndex, pastEvents.length)}
          >
            &gt;
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
