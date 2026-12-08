
function ParcelCard({ parcel, onCancel }) {
  return (
    <div className="parcel-card">
      <h3>Tracking ID: {parcel.trackingId}</h3>

      <p>
        <strong>Hub:</strong>{" "}
        {parcel.hubId?.name || "Hub information unavailable"}
      </p>

      <p>
        <strong>Weight:</strong> {parcel.weightKg} kg
      </p>

      <p>
        <strong>Delivery:</strong> {parcel.deliveryType}
      </p>

      <p>
        <strong>Charge:</strong> ₹{parcel.charge}
      </p>

      <p>
        <strong>Status:</strong>{" "}
        <span className={`status ${parcel.status}`}>
          {parcel.status}
        </span>
      </p>

      {parcel.status === "booked" && (
        <button
          className="cancel-button"
          onClick={() => onCancel(parcel._id)}
        >
          Cancel Parcel
        </button>
      )}
    </div>
  );
}

export default ParcelCard;
