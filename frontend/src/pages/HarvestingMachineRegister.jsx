import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./HarvestingMachineRegister.css";

function HarvestingMachineRegister() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    machine: "",
    model: "",
    location: "",
    phone: "",
    experience: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Harvesting Machine Owner Registered Successfully! 🌾");

    navigate("/harvesting-machines");
  };

  return (
    <div className="harvest-register-page">

      <div className="harvest-register-card">

        <div className="harvest-register-icon">
          🌾
        </div>

        <h1>Register Harvesting Machine</h1>

        <p>
          Add your machine owner details
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Owner Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="machine"
            placeholder="Machine Name"
            value={formData.machine}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="model"
            placeholder="Machine Model"
            value={formData.model}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="experience"
            placeholder="Experience (Example: 5 Years)"
            value={formData.experience}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Register Owner
          </button>

        </form>

      </div>

    </div>
  );
}

export default HarvestingMachineRegister;