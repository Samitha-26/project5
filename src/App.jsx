import React, { useState } from "react";
import "./App.css";

function App() {

  // Modal State
  const [showModal, setShowModal] = useState(false);

  // Delivery Details State
  const [trackingId, setTrackingId] =
    useState("TRK10245");

  const [deliveryStatus, setDeliveryStatus] =
    useState("Out for Delivery");

  const [deliveryDate, setDeliveryDate] =
    useState("2026-05-25");

  // Form Input State
  const [trackingInput, setTrackingInput] =
    useState("");

  const [statusInput, setStatusInput] =
    useState("");

  const [dateInput, setDateInput] =
    useState("");

  // Save Function
  const handleSave = () => {

    // Validation
    if (
      trackingInput.trim() === "" ||
      statusInput === "" ||
      dateInput === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    // Update Card
    setTrackingId(trackingInput);
    setDeliveryStatus(statusInput);
    setDeliveryDate(dateInput);

    // Clear Inputs
    setTrackingInput("");
    setStatusInput("");
    setDateInput("");

    // Close Modal
    setShowModal(false);
  };

  return (
    <div className="container">

      {/* Delivery Card */}
      <div className="card">

        <img
          src="https://cdn-icons-png.flaticon.com/512/1048/1048315.png"
          alt="Delivery"
          className="delivery-image"
        />

        <h2>Delivery Tracking</h2>

        <div className="details">

          <p>
            <strong>Tracking ID:</strong>
            {trackingId}
          </p>

          <p>
            <strong>Delivery Status:</strong>
            {deliveryStatus}
          </p>

          <p>
            <strong>Expected Date:</strong>
            {deliveryDate}
          </p>

        </div>

        <button
          className="open-btn"
          onClick={() => setShowModal(true)}
        >
          Add Tracking Details
        </button>

      </div>

      {/* Modal */}
      {showModal && (

        <div className="modal">

          <div className="modal-content">

            <h3>Tracking Details Form</h3>

            <input
              type="text"
              placeholder="Tracking ID"
              value={trackingInput}
              onChange={(e) =>
                setTrackingInput(e.target.value)
              }
            />

            <select
              value={statusInput}
              onChange={(e) =>
                setStatusInput(e.target.value)
              }
            >
              <option value="">
                Select Delivery Status
              </option>

              <option>Pending</option>
              <option>Shipped</option>
              <option>Out for Delivery</option>
              <option>Delivered</option>

            </select>

            <input
              type="date"
              value={dateInput}
              onChange={(e) =>
                setDateInput(e.target.value)
              }
            />

            <div className="button-group">

              <button
                className="save-btn"
                onClick={handleSave}
              >
                Save
              </button>

              <button
                className="close-btn"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default App;