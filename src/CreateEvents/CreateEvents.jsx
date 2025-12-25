import { useState } from "react";
import axios from "axios";
import styles from "./CreateEvents.module.css";
import Header from "../HeaderSection/Header";
import Footer from "../FooterSection/Footer";

export default function CreateEvent() {
  const [eventData, setEventData] = useState({
    name: "",
    date: "",
    time: "",
    location: "",
    description: "",
    price: "",
    type: "",
    image: "",
  });

  const [imageMode, setImageMode] = useState("upload");
  const [imagePreview, setImagePreview] = useState("");
  const [customType, setCustomType] = useState("");
  const [isPaid, setIsPaid] = useState(false);

  const handleChange = (e) => {
    setEventData({ ...eventData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImagePreview(URL.createObjectURL(file));
    setEventData({ ...eventData, image: file });
  };

  const handleImageUrl = (e) => {
    setImagePreview(e.target.value);
    setEventData({ ...eventData, image: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const finalType =
      eventData.type === "Others" ? customType : eventData.type;

    const formData = new FormData();
    Object.entries({
      ...eventData,
      type: finalType,
      price: isPaid ? eventData.price : 0,
    }).forEach(([key, value]) => formData.append(key, value));

    try {
      console.log("Submitting event data:", {eventData});
      await axios.post(
        "http://localhost:3000/api/events/create",
        eventData,
        {headers: {
        'Content-Type': 'application/json',
      }},
        // formData,
        // { headers: { "Content-Type": "multipart/form-data" } }
      );
      alert("🎉 Event Created Successfully");
    } catch {
      alert("❌ Failed to create event");
    }
  };

  return (
    <>
      <Header />

      <div className={styles.eventPage}>
        <div className={styles.eventCard}>
          {/* IMAGE PREVIEW */}
          <div
            className={styles.eventPreview}
            style={{
              backgroundImage: `url(${
                imagePreview ||
                "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4"
              })`,
            }}
          >
            <span className={styles.badge}>
              {eventData.type === "Others"
                ? customType || "Event Type"
                : eventData.type || "Event Type"}
            </span>
          </div>

          {/* FORM */}
          <form className={styles.eventForm} onSubmit={handleSubmit}>
            <h2>Create Your Event</h2>

            <div className={styles.inputGroup}>
              <input required name="name" onChange={handleChange} />
              <label>Event Name</label>
            </div>

            <div className={styles.row}>
              <div className={styles.inputGroup}>
                <input type="date" required name="date" onChange={handleChange} />
                <label>Date</label>
              </div>
              <div className={styles.inputGroup}>
                <input required name="time" onChange={handleChange} />
                <label>Time</label>
              </div>
            </div>

            <div className={styles.inputGroup}>
              <input required name="location" onChange={handleChange} />
              <label>Location</label>
            </div>

            {/* IMAGE MODE */}
            <div className={styles.pillRow}>
              {["upload", "url"].map((mode) => (
                <span
                  key={mode}
                  className={
                    imageMode === mode
                      ? `${styles.pill} ${styles.active}`
                      : styles.pill
                  }
                  onClick={() => setImageMode(mode)}
                >
                  {mode === "upload" ? "Upload Image" : "Image URL"}
                </span>
              ))}
            </div>

            {imageMode === "upload" ? (
              <div className={styles.uploadBox}>
                <input
                  type="file"
                  id="imageUpload"
                  hidden
                  accept="image/*"
                  onChange={handleImageUpload}
                />
                <label htmlFor="imageUpload" className={styles.uploadBtn}>
                  📷 Choose Image
                </label>
                <span className={styles.uploadHint}>
                  PNG, JPG, WEBP
                </span>
              </div>
            ) : (
              <div className={styles.inputGroup}>
                <input onChange={handleImageUrl} />
                <label>Image URL</label>
              </div>
            )}

            {/* EVENT TYPE */}
            <div className={styles.pillRow}>
              {["Music", "Tech", "Sports", "Art", "Business", "Others"].map(
                (type) => (
                  <span
                    key={type}
                    className={
                      eventData.type === type
                        ? `${styles.pill} ${styles.active}`
                        : styles.pill
                    }
                    onClick={() =>
                      setEventData({ ...eventData, type })
                    }
                  >
                    {type}
                  </span>
                )
              )}
            </div>

            {eventData.type === "Others" && (
              <div className={styles.inputGroup}>
                <input
                  required
                  value={customType}
                  onChange={(e) => setCustomType(e.target.value)}
                />
                <label>Enter your event type</label>
              </div>
            )}

            <div className={styles.inputGroup}>
              <textarea
                rows="3"
                required
                name="description"
                onChange={handleChange}
              />
              <label>Description</label>
            </div>

            {/* PRICE */}
            <div className={styles.priceRow}>
              <label className={styles.switch}>
                <input
                  type="checkbox"
                  checked={isPaid}
                  onChange={() => setIsPaid(!isPaid)}
                />
                <span className={styles.slider}></span>
              </label>

              <span>{isPaid ? "Paid Event" : "Free Event"}</span>

              {isPaid && (
                <input
                  type="number"
                  placeholder="₹ Price"
                  name="price"
                  onChange={handleChange}
                />
              )}
            </div>

            <button className={styles.submitBtn} type="submit">
              Create Event
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </>
  );
}
