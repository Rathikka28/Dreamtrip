
import "./App.css";
import MyTrips from "./myTrips";
import { useState } from "react";

function App() {
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [budget, setBudget] = useState("");
  const [travelers, setTravelers] = useState(1);
  const [interests, setInterests] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/trips`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          destination,
          startDate,
          endDate,
          budget: Number(budget),
          travelers: Number(travelers),
          interests
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save trip");
      }

      setMessage("Your trip has been saved successfully! ✈️");

    } catch (error) {
      setMessage(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const toggleInterest = (interest) => {
    setInterests((previous) =>
      previous.includes(interest)
        ? previous.filter((item) => item !== interest)
        : [...previous, interest]
    );
  };
const chooseDestination = (place) => {
  setDestination(place);

  document.getElementById("planner")?.scrollIntoView({
    behavior: "smooth"
  });
};
  return (
    <div className="website">

      <nav className="navbar">
        <div className="logo">🌍 DreamTrip</div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#planner">Plan Trip</a>
          <a href="#my-trips">My Trips</a>
        </div>

        <a href="#planner" className="nav-button">
          Start Planning
        </a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">EXPLORE THE WORLD YOUR WAY</p>

          <h1>
            Your Journey.
            <br />
            Your Story.
            <br />
            <span>Your Dream Trip.</span>
          </h1>

          <p className="hero-description">
            Discover beautiful destinations and plan unforgettable
            adventures with Dream Trip Builder.
          </p>

          <a href="#planner" className="hero-button">
            Plan Your Trip →
          </a>
        </div>
      </section>

      <section className="features" id="about">
        <h2>Why Dream Trip Builder?</h2>
        <p className="section-subtitle">
          Everything you need to start planning your next adventure.
        </p>

        <div className="feature-grid">
          <div className="feature-card">
            <span>🌍</span>
            <h3>Explore Places</h3>
            <p>Choose your dream destination.</p>
          </div>

          <div className="feature-card">
            <span>💰</span>
            <h3>Manage Budget</h3>
            <p>Plan your trip according to your budget.</p>
          </div>

          <div className="feature-card">
            <span>✈️</span>
            <h3>Easy Planning</h3>
            <p>Organize your travel details in one place.</p>
          </div>
        </div>
      </section>

<section className="destinations" id="destinations">
  <div className="planner-heading">
    <p className="tagline">FIND YOUR NEXT ADVENTURE</p>
    <h2>Explore Popular Destinations 🌍</h2>
    <p>Discover places worth travelling to.</p>
  </div>

  <div className="destination-grid">

    <div className="destination-card">
      <img src="https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=600" alt="Ooty"/>
      <div className="destination-info">
        <h3>Ooty, Tamil Nadu</h3>
        <p>Beautiful hills and tea gardens.</p>
        <button type="button" onClick={() => chooseDestination("Ooty")}>
  Plan Your Trip →
</button>
      </div>
    </div>

    <div className="destination-card">
      <img src="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600" alt="Kerala"/>
      <div className="destination-info">
        <h3>Kerala</h3>
        <p>Explore peaceful backwaters.</p>
        <button type="button" onClick={() => chooseDestination("Kerala")}>
  Plan Your Trip →
</button>
      </div>
    </div>

    <div className="destination-card">
      <img src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600" alt="Goa"/>
      <div className="destination-info">
        <h3>Goa</h3>
        <p>Enjoy beaches and sunsets.</p>
        <button type="button" onClick={() => chooseDestination("Goa")}>
  Plan Your Trip →
</button>
      </div>
    </div>

    <div className="destination-card">
      <img src="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600" alt="Manali"/>
      <div className="destination-info">
        <h3>Manali</h3>
        <p>Experience mountains and adventure.</p>
        <button type="button" onClick={() => chooseDestination("Manali")}>
  Plan Your Trip →
</button>
      </div>
    </div>

    <div className="destination-card">
      <img src="https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=600" alt="Kodaikanal"/>
      <div className="destination-info">
        <h3>Kodaikanal</h3>
        <p>Relax among misty mountains.</p>
        <button type="button" onClick={() => chooseDestination("Kodaikanal")}>
  Plan Your Trip →
</button>
      </div>
    </div>

    <div className="destination-card">
      <img src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600" alt="Mountain escape"/>
      <div className="destination-info">
        <h3>Mountain Escape</h3>
        <p>Discover beautiful natural landscapes.</p>
        <button type="button" onClick={() => chooseDestination("Mountain Escape")}>
  Plan Your Trip →
</button>
      </div>
    </div>

  </div>
</section>


      <section className="planner" id="planner">
        <div className="planner-heading">
          <p className="tagline">LET'S PLAN SOMETHING AMAZING</p>
          <h2>Plan Your Dream Trip ✈️</h2>
          <p>Fill in your travel details below.</p>
        </div>

        <form className="trip-form" onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Destination</label>
            <input
              type="text"
              placeholder="Where do you want to go?"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                required
              />
            </div>

            <div className="form-group">
              <label>End Date</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                min={startDate || new Date().toISOString().split("T")[0]}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Budget (₹)</label>
              <input
                type="number"
                min="1"
                placeholder="Enter your budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Number of Travelers</label>
              <input
                type="number"
                min="1"
                value={travelers}
                onChange={(e) => setTravelers(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Choose Your Interests</label>

            <div className="interest-options">
              {["Nature", "Adventure", "Shopping", "Photography", "Food", "Culture"].map((item) => (
                <button
                  type="button"
                  key={item}
                  className={interests.includes(item) ? "interest active" : "interest"}
                  onClick={() => toggleInterest(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <button className="submit-button" type="submit" disabled={loading}>
            {loading ? "Saving Your Trip..." : "Create My Trip ✈️"}
          </button>

          {message && (
            <p className="message">{message}</p>
          )}

        </form>
      </section>
      <MyTrips/>
      <footer>
        <h2>🌍 Dream Trip Builder</h2>
        <p>Explore more. Dream bigger. Travel further.</p>
        <p>© 2026 Dream Trip Builder. All rights reserved.</p>
      </footer>
      <button
  className="back-to-top"
  type="button"
  aria-label="Back to top"
  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
>
  ↑ Top
</button>

    </div>
  );
}

export default App;
