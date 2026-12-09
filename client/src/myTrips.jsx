import { useEffect, useState } from "react";
const API = import.meta.env.VITE_API_URL;
function MyTrips() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [editingTrip, setEditingTrip] = useState(false);
  const [editForm, setEditForm] = useState({});
 useEffect(() => {
  fetch(`${API}/api/trips`)
    .then((res) => {
      if (!res.ok) throw new Error("Failed to fetch trips");
      return res.json();
    })
    .then((data) => setTrips(data))
    .catch((err) => console.error("Error fetching trips:", err))
    .finally(() => setLoading(false));
}, []);

function startEditing() {
  setEditForm({
    destination: selectedTrip.destination || "",
    startDate: selectedTrip.startDate?.slice(0, 10) || "",
    endDate: selectedTrip.endDate?.slice(0, 10) || "",
    budget: selectedTrip.budget ?? "",
    travelers: selectedTrip.travelers ?? "",
    interests: selectedTrip.interests?.join(", ") || "",
  });

  setEditingTrip(true);
}

async function saveTrip(event) {
  event.preventDefault();

  const updatedData = {
    ...editForm,
    budget: Number(editForm.budget),
    travelers: Number(editForm.travelers),
    interests: editForm.interests
      .split(",")
      .map((interest) => interest.trim())
      .filter(Boolean),
  };

  try {
    const response = await fetch(
      `${API}/api/trips/${selectedTrip._id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedData),
      }
    );

    if (!response.ok) {
      throw new Error("Could not update trip");
    }

    const updatedTrip = await response.json();

    setTrips((currentTrips) =>
      currentTrips.map((trip) =>
        trip._id === updatedTrip._id ? updatedTrip : trip
      )
    );

    setSelectedTrip(updatedTrip);
    setEditingTrip(false);

  } catch (error) {
    console.error("Error updating trip:", error);
    alert("Could not update the trip. Please try again.");
  }
}


  async function deleteTrip(id) {
    if (!window.confirm("Are you sure you want to delete this trip?")) {
      return;
    }

    try {
      const response = await fetch(`${API}/api/trips/${id}`, {
  method: "DELETE",
}); 
      

      if (!response.ok) {
        throw new Error("Could not delete trip");
      }

      setTrips((currentTrips) =>
        currentTrips.filter((trip) => trip._id !== id)
      );

      if (selectedTrip?._id === id) {
        setSelectedTrip(null);
      }
    } catch (error) {
      console.error("Error deleting trip:", error);
      alert("Could not delete the trip. Please try again.");
    }
  }

  if (selectedTrip) {
    return (
      <section className="my-trips" id="my-trips">
        <button
          className="back-button"
          type="button"
          onClick={() => setSelectedTrip(null)}
        >
          ← Back to My Trips
        </button>

        {editingTrip ? (
  <form className="edit-trip-form" onSubmit={saveTrip}>
    <h2>Edit Trip</h2>

    <label>
      Destination
      <input
        value={editForm.destination}
        onChange={(event) =>
          setEditForm({ ...editForm, destination: event.target.value })
        }
        required
      />
    </label>

    <label>
      Start date
      <input
        type="date"
        value={editForm.startDate}
        onChange={(event) =>
          setEditForm({ ...editForm, startDate: event.target.value })
        }
        required
      />
    </label>

    <label>
      End date
      <input
        type="date"
        value={editForm.endDate}
        onChange={(event) =>
          setEditForm({ ...editForm, endDate: event.target.value })
        }
        required
      />
    </label>

    <label>
      Budget
      <input
        type="number"
        value={editForm.budget}
        onChange={(event) =>
          setEditForm({ ...editForm, budget: event.target.value })
        }
        required
      />
    </label>

    <label>
      Travelers
      <input
        type="number"
        value={editForm.travelers}
        onChange={(event) =>
          setEditForm({ ...editForm, travelers: event.target.value })
        }
        required
      />
    </label>

    <label>
      Interests (separate with commas)
      <input
        value={editForm.interests}
        onChange={(event) =>
          setEditForm({ ...editForm, interests: event.target.value })
        }
      />
    </label>

    <button className="details-button" type="submit">
      Save Changes
    </button>
    <button
      className="back-button"
      type="button"
      onClick={() => setEditingTrip(false)}
    >
      Cancel
    </button>
  </form>
) : (
  <div className="trip-details-card">
    <h2>{selectedTrip.destination}</h2>
    <p><strong>Start date:</strong> {selectedTrip.startDate?.slice(0, 10)}</p>
    <p><strong>End date:</strong> {selectedTrip.endDate?.slice(0, 10)}</p>
    <p><strong>Budget:</strong> ₹{selectedTrip.budget}</p>
    <p><strong>Travelers:</strong> {selectedTrip.travelers}</p>
    <p>
      <strong>Interests:</strong>{" "}
      {selectedTrip.interests?.join(", ") || "Not specified"}
    </p>

    <button
      className="details-button"
      type="button"
      onClick={startEditing}
    >
      Edit Trip
    </button>

    <button
      className="delete-button"
      type="button"
      onClick={() => deleteTrip(selectedTrip._id)}
    >
      Delete Trip
    </button>
  </div>
)}
      </section>
    );
  }

  return (
    <section className="my-trips" id="my-trips">
      <h2>My Trips ✈️</h2>
      <p>Your saved travel plans</p>

      {loading ? (
        <p>Loading your trips...</p>
      ) : trips.length === 0 ? (
        <p>No trips found. Start planning your next adventure!</p>
      ) : (
        <div className="my-trips-grid">
          {trips.map((trip) => (
            <div className="my-trip-card" key={trip._id}>
              <h3>{trip.destination}</h3>
              <p>Start Date: {trip.startDate?.slice(0, 10)}</p>
              <p>End Date: {trip.endDate?.slice(0, 10)}</p>
              <p>Budget: ₹{trip.budget}</p>

              <button
                className="details-button"
                type="button"
                onClick={() => setSelectedTrip(trip)}
              >
                View Details
              </button>

              <button
                className="delete-button"
                type="button"
                onClick={() => deleteTrip(trip._id)}
              >
                Delete Trip
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}




 

export default MyTrips;