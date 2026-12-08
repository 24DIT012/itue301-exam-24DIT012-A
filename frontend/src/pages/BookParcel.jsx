
import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";

function BookParcel() {
  const [hubs, setHubs] = useState([]);
  const [form, setForm] = useState({
    hubId: "",
    weightKg: "",
    deliveryType: "standard",
    description: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Fetch available hubs
  useEffect(() => {
    const fetchHubs = async () => {
      try {
        const data = await apiRequest("/hubs");
        setHubs(data.hubs || []);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchHubs();
  }, []);

  // Live delivery charge calculation
  const weight = Number(form.weightKg) || 0;

  let charge = 50 + 20 * weight;

  if (form.deliveryType === "express") {
    charge *= 1.5;
  }

  charge = Math.round(charge);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      await apiRequest("/parcels", {
        method: "POST",
        body: JSON.stringify(form),
      });

      setMessage("Parcel booked successfully!");

      setForm({
        hubId: "",
        weightKg: "",
        deliveryType: "standard",
        description: "",
      });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="page-container">
      <h1>Book a Parcel</h1>

      <form className="parcel-form" onSubmit={handleSubmit}>
        <label>Delivery Hub</label>

        <select
          name="hubId"
          value={form.hubId}
          onChange={handleChange}
          required
        >
          <option value="">Select a hub</option>

          {hubs
            .filter((hub) => hub.isActive)
            .map((hub) => (
              <option key={hub._id} value={hub._id}>
                {hub.name}
              </option>
            ))}
        </select>

        <label>Weight (kg)</label>

        <input
          type="number"
          name="weightKg"
          min="0.1"
          step="0.1"
          value={form.weightKg}
          onChange={handleChange}
          required
        />

        <label>Delivery Type</label>

        <select
          name="deliveryType"
          value={form.deliveryType}
          onChange={handleChange}
        >
          <option value="standard">Standard</option>
          <option value="express">Express</option>
        </select>

        <label>Description</label>

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Describe your parcel"
        />

        <div className="charge-box">
          <h3>Estimated Delivery Charge</h3>
          <h2>₹{charge}</h2>
          <p>Base ₹50 + ₹20 per kg</p>
          <p>Express delivery: 1.5x multiplier</p>
        </div>

        {message && <p className="success">{message}</p>}
        {error && <p className="error">{error}</p>}

        <button type="submit">Book Parcel</button>
      </form>
    </div>
  );
}

export default BookParcel;
