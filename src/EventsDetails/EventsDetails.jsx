import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Header from "../HeaderSection/Header";
import Footer from "../footerSection/Footer";
import "./EventsDetails.css";
function UpcomingEventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/app/eventdetails/${id}`)
      .then((res) => {
        setEvent(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching event details:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="loader">Loading event details...</div>;
  }

  if (!event) {
    return <div className="error">Event not found</div>;
  }

  return (
    <>
      <Header />

      <div className="event-details-container">
        <img
          src={event.image}
          alt={event.name}
          className="event-banner"
        />

        <div className="event-details-content">
          <h1>{event.name}</h1>

          <p className="event-date">
            📅 {new Date(event.date).toDateString()}
          </p>

          <p className="event-type">🎭 {event.type}</p>

          <p className="event-location">
            📍 {event.location}
          </p>

          <p className="event-description">
            {event.description}
          </p>

          <div className="event-meta">
            <span>⏰ Time: {event.time}</span>
            <span>💰 Price: ₹{event.price}</span>
          </div>

          <button className="book-btn">Book Now</button>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default UpcomingEventDetails;
