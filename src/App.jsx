import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Events from "./Pages/Event";
import NotFound from "./Pages/NotFound";
import About from "./Pages/About";
import EventsDetails from "./EventsDetails/EventsDetails";
import CreateEvent from "./CreateEvents/CreateEvents";
import Email_verification from "./email_verification/email_main";
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/events" element={<Events />} />
      <Route path="/about" element={<About />} />
      <Route path="/event/:id" element={<EventsDetails />} />
      <Route path="/create-event" element={<CreateEvent />} />
      <Route path="/email-verification" element={<Email_verification />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
