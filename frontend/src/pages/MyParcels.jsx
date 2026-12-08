
import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";
import ParcelCard from "../components/ParcelCard";

function MyParcels() {
  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchParcels = async () => {
    try {
      const data = await apiRequest("/parcels/my");
      setParcels(data.parcels || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchParcels();
  }, []);

  const cancelParcel = async (id) => {
    try {
      await apiRequest(`/parcels/${id}/cancel`, {
        method: "PATCH",
      });

      alert("Parcel cancelled successfully!");
      fetchParcels();
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <h2>Loading parcels...</h2>;

  return (
    <div className="page-container">
      <h1>My Parcels</h1>

      {error && <p className="error">{error}</p>}

      {parcels.length === 0 && !error && (
        <p>You have not booked any parcels yet.</p>
      )}

      <div className="parcel-list">
        {parcels.map((parcel) => (
          <ParcelCard
            key={parcel._id}
            parcel={parcel}
            onCancel={cancelParcel}
          />
        ))}
      </div>
    </div>
  );
}

export default MyParcels;
