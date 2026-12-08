
const EventEmitter = require("events");

const notificationEmitter = new EventEmitter();

// Listen for parcel booking events
notificationEmitter.on("parcelBooked", (parcel) => {
  setTimeout(() => {
    console.log(
      `NOTIFICATION: Parcel ${parcel.trackingId} booked successfully!`
    );
  }, 2000);
});

// Listen for parcel status updates
notificationEmitter.on("parcelStatusUpdated", (parcel) => {
  setTimeout(() => {
    console.log(
      `NOTIFICATION: Parcel ${parcel.trackingId} status changed to ${parcel.status}`
    );
  }, 2000);
});

module.exports = notificationEmitter;
