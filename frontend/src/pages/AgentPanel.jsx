
import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";

function AgentPanel() {
  const [parcels, setParcels] = useState([]);
  const [error, setError] = useState("");

  const fetchParcels = async () => {
    try {
      const data = await apiRequest("/parcels");
      setParcels(data.parcels || []);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchParcels();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await apiRequest(`/parcels/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });

      alert("Parcel status updated!");
      fetchParcels();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="page-container">
      <h1>Delivery Agent Panel</h1>

      {error && <p className="error">{error}</p>}

      {parcels.map((parcel) => (
        <div className="parcel-card" key={parcel._id}>
          <h3>{parcel.trackingId}</h3>

          <p>Current Status: {parcel.status}</p>

          <select
            value={parcel.status}
            onChange={(e) =>
              updateStatus(parcel._id, e.target.value)
            }
          >
            <option value="booked">Booked</option>
            <option value="in-transit">In Transit</option>
            <option value="out-for-delivery">Out for Delivery</option>
            <option value="delivered">Delivered</option>
          </select>
        </div>
      ))}
    </div>
  );
}

export default AgentPanel;
