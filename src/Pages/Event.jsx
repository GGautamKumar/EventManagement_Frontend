import { useState } from "react";
import Header from "../HeaderSection/Header";
import Footer from "../FooterSection/Footer";
import styles from "./Events.module.css";

// Dummy events data grouped by month
const eventsData = {
  January: [
    {
      name: "New Year Concert",
      date: "2025-01-01",
      image:
        "https://media.gettyimages.com/id/1266131576/photo/crown-rising-hand-in-concert.jpg?s=612x612&w=0&k=20&c=LzvMDTLXTraq5kDjRd2fIUlHZ2XNJHuEfaKoz9kqSxk=",
    },
    {
      name: "Winter Festival",
      date: "2025-01-15",
      image:
        "https://media.gettyimages.com/id/2059578917/photo/new-delhi-india-crowds-enjoy-the-performance-of-singer-music-composer-vishal-mishra-during.jpg?s=612x612&w=0&k=20&c=mMev54Mx6Yxd3C6hulxW7Cun3UtYtl-gCG-yRazjdLU=",
    },
  ],
  February: [
    {
      name: "Valentine Concert",
      date: "2025-02-14",
      image:
        "https://media.gettyimages.com/id/2189155318/photo/mumbai-india-canadian-singer-bryan-adams-performs-during-a-concert-at-nesco-centre-goregaon.jpg?s=612x612&w=0&k=20&c=LLh3DlBUcU77peikyAvo1u6sS9eZhXxYpipk3AFbzl0=",
    },
    {
      name: "Carnival Party",
      date: "2025-02-20",
      image:
        "https://media.gettyimages.com/id/2187966042/photo/mumbai-india-adam-levine-at-his-performance-during-maroon-5-bookmyshow-live-concert-on.jpg?s=612x612&w=0&k=20&c=KeHm5aOOUZfRphbK1_571gZq8x9rd-WbZ0PKr103VTg=",
    },
  ],
  March: [
    {
      name: "Spring Music Fest",
      date: "2025-03-08",
      image:
        "https://media.gettyimages.com/id/624825448/photo/mumbai-india-british-rock-band-coldplay-performs-at-global-citizen-india-at-mmrda-ground-bkc.jpg?s=612x612&w=0&k=20&c=MPxFqnwz9EIs6EhY9ZtEVJINCpFlr4fvIWzbrYdVGsY=",
    },
  ],
};

function Events() {
  const [sliderIndex, setSliderIndex] = useState({});

  const prevSlide = (month) => {
    setSliderIndex((prev) => ({
      ...prev,
      [month]: prev[month] === 0 ? 0 : prev[month] - 1,
    }));
  };

  const nextSlide = (month, length) => {
    setSliderIndex((prev) => ({
      ...prev,
      [month]: prev[month] === length - 1 ? prev[month] : prev[month] + 1,
    }));
  };

  return (
    <div className={styles.eventsPage}>
      <Header />

      <div className={styles.eventsContainer}>
        <h1>📅 Events Calendar</h1>

        {Object.keys(eventsData).map((month) => {
          const index = sliderIndex[month] || 0;

          return (
            <div className={styles.monthSection} key={month}>
              <h2>{month}</h2>

              <div className={styles.monthCarousel}>
                <button
                  className={`${styles.arrow} ${styles.left}`}
                  onClick={() => prevSlide(month)}
                >
                  &lt;
                </button>

                <div
                  className={styles.monthTrack}
                  style={{
                    transform: `translateX(-${index * 250}px)`,
                  }}
                >
                  {eventsData[month].map((event, idx) => (
                    <div className={styles.eventCard} key={idx}>
                      <img src={event.image} alt={event.name} />

                      <div className={styles.eventInfo}>
                        <h3>{event.name}</h3>
                        <p>{new Date(event.date).toDateString()}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  className={`${styles.arrow} ${styles.right}`}
                  onClick={() =>
                    nextSlide(month, eventsData[month].length)
                  }
                >
                  &gt;
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <Footer />
    </div>
  );
}

export default Events;
