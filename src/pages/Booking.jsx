import { useState } from "react";

function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    pickup: "",
    dropoff: "",
    date: "",
    time: "",
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (formData.phone.length < 10) {
      newErrors.phone = "Phone number must be at least 10 digits.";
    }

    if (!formData.pickup.trim()) {
      newErrors.pickup = "Pickup location is required.";
    }

    if (!formData.dropoff.trim()) {
      newErrors.dropoff = "Drop-off location is required.";
    }

    if (!formData.date) {
      newErrors.date = "Date is required.";
    }

    if (!formData.time) {
      newErrors.time = "Time is required.";
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSuccessMessage("");
      return;
    }

    setErrors({});
    setSuccessMessage("Your taxi ride has been booked successfully!");

    setFormData({
      name: "",
      phone: "",
      pickup: "",
      dropoff: "",
      date: "",
      time: "",
    });
  }

  return (
    <section className="page">
      <h1>Book a Ride</h1>

      <p>Fill out the form below to schedule your taxi ride.</p>

      {successMessage && <p className="success-message">{successMessage}</p>}

      <form className="booking-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>

          <input
            id="name"
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
          />

          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number</label>

          <input
            id="phone"
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handleChange}
          />

          {errors.phone && <p className="error">{errors.phone}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="pickup">Pickup Location</label>

          <input
            id="pickup"
            type="text"
            name="pickup"
            placeholder="Enter pickup location"
            value={formData.pickup}
            onChange={handleChange}
          />

          {errors.pickup && <p className="error">{errors.pickup}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="dropoff">Drop-off Location</label>

          <input
            id="dropoff"
            type="text"
            name="dropoff"
            placeholder="Enter drop-off location"
            value={formData.dropoff}
            onChange={handleChange}
          />

          {errors.dropoff && <p className="error">{errors.dropoff}</p>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="date">Date</label>

            <input
              id="date"
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />

            {errors.date && <p className="error">{errors.date}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="time">Time</label>

            <input
              id="time"
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
            />

            {errors.time && <p className="error">{errors.time}</p>}
          </div>
        </div>

        <button className="primary-button" type="submit">
          Submit Booking
        </button>
      </form>
    </section>
  );
}

export default Booking;
