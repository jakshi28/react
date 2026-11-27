import { useState } from "react";
import { supabase } from "./supabase";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    guest_name: "",
    email: "",
    phone: "",
    check_in: "",
    check_out: "",
    guests: 1,
    room_type: "Standard",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const today = new Date().toLocaleDateString("en-CA");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (form.check_in < today) {
      setMessage("Check-in date cannot be in the past.");
      return;
    }

    if (form.check_out <= form.check_in) {
      setMessage("Check-out must be after check-in.");
      return;
    }

    setLoading(true);

    const { error } = await supabase
      .from("bookings")
      .insert([{
        ...form,
        guests: Number(form.guests),
      }]);

    setLoading(false);

    if (error) {
      setMessage("Booking failed: " + error.message);
    } else {
      setMessage("Booking submitted successfully!");
      setForm({
        guest_name: "",
        email: "",
        phone: "",
        check_in: "",
        check_out: "",
        guests: 1,
        room_type: "Standard",
      });
    }
  };

  return (
    <div className="page">
      <div className="booking-card">
        <div className="header">
          <span className="hotel-icon">🏨</span>
          <h1>Hotel Booking</h1>
          <p>Book your perfect stay with us.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            name="guest_name"
            placeholder="Enter your full name"
            value={form.guest_name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            value={form.phone}
            onChange={handleChange}
          />

          <div className="form-row">
            <div>
              <label>Check-in</label>
              <input
                type="date"
                name="check_in"
                min={today}
                value={form.check_in}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Check-out</label>
              <input
                type="date"
                name="check_out"
                min={form.check_in || today}
                value={form.check_out}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div>
              <label>Guests</label>
              <input
                type="number"
                name="guests"
                min="1"
                max="10"
                value={form.guests}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Room Type</label>
              <select
                name="room_type"
                value={form.room_type}
                onChange={handleChange}
              >
                <option value="Standard">Standard</option>
                <option value="Deluxe">Deluxe</option>
                <option value="Suite">Suite</option>
                <option value="Family">Family</option>
              </select>
            </div>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Book Now"}
          </button>

          {message && (
            <p className="message" role="status">
              {message}
            </p>
          )}
        </form>

        <p className="footer">
          Thank you for choosing our hotel ❤️
        </p>
      </div>
    </div>
  );
}

export default App;