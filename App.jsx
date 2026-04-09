import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [events] = useState([
    { id: 1, name: "Concert Night", date: "2026-05-10", price: 500 },
    { id: 2, name: "Art Exhibition", date: "2026-06-01", price: 300 },
    { id: 3, name: "Tech Meetup", date: "2026-07-15", price: 200 },
  ]);

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [tickets, setTickets] = useState(1);
  const [confirmation, setConfirmation] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "user" && password === "123") {
      setIsLoggedIn(true);
    } else {
      alert("Invalid credentials!");
    }
  };

  const handleBooking = () => {
    if (selectedEvent) {
      setConfirmation(
        `You have booked ${tickets} ticket(s) for "${selectedEvent.name}" on ${selectedEvent.date}. Total: ₹${
          selectedEvent.price * tickets
        }`
      );
    } else {
      alert("Please select an event!");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
    setPassword("");
    setSelectedEvent(null);
    setTickets(1);
    setConfirmation("");
  };

  if (!isLoggedIn) {
    return (
      <div className="app">
        <h1>Login to Book Tickets</h1>
        <form className="login-form" onSubmit={handleLogin}>
          <label>
            Username:
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </label>
          <label>
            Password:
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>
          <button type="submit">Login</button>
        </form>
      </div>
    );
  }

  return (
    <div className="app">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Event Ticket Booking</h1>
        <button onClick={handleLogout} style={{ padding: "5px 10px", cursor: "pointer" }}>
          Logout
        </button>
      </div>

      <p>Logged in as <strong>{username}</strong></p>

      <div className="event-list">
        <h2>Available Events</h2>
        <ul>
          {events.map((event) => (
            <li
              key={event.id}
              className={selectedEvent?.id === event.id ? "selected" : ""}
              onClick={() => setSelectedEvent(event)}
            >
              {event.name} - {event.date} - ₹{event.price}
            </li>
          ))}
        </ul>
      </div>

      <div className="booking-form">
        <h2>Book Tickets</h2>
        <label>
          Number of tickets:
          <input
            type="number"
            min="1"
            value={tickets}
            onChange={(e) => setTickets(parseInt(e.target.value))}
          />
        </label>
        <button onClick={handleBooking}>Book Now</button>
      </div>

      {confirmation && <div className="confirmation">{confirmation}</div>}
    </div>
  );
};

export default App;