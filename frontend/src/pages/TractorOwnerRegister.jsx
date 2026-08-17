import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ownerApi } from "../api";
import "./TractorOwnerRegister.css";

function TractorOwnerRegister() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", phone: "", location: "", tractorModel: "", tractorNumber: "", experience: "", availability: "Available" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await ownerApi.create("tractor", formData);
      alert("Tractor Owner Registered Successfully! 🚜🌾");
      navigate("/tractor-owners");
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tractor-register-page">
      <div className="tractor-register-container">
        <div className="register-header"><div className="register-icon">🚜</div><h1>Register Your Tractor</h1><p>Add your tractor and owner details to connect with farmers.</p></div>
        <form className="tractor-register-form" onSubmit={handleSubmit}>
          <div className="form-group"><label>Owner Name</label><input type="text" name="name" placeholder="Enter owner name" value={formData.name} onChange={handleChange} required /></div>
          <div className="form-group"><label>Phone Number</label><input type="tel" name="phone" placeholder="Enter phone number" value={formData.phone} onChange={handleChange} required /></div>
          <div className="form-group"><label>Location</label><input type="text" name="location" placeholder="Enter your location" value={formData.location} onChange={handleChange} required /></div>
          <div className="form-group"><label>Tractor Model</label><input type="text" name="tractorModel" placeholder="Example: Mahindra 575 DI" value={formData.tractorModel} onChange={handleChange} required /></div>
          <div className="form-group"><label>Tractor Registration Number</label><input type="text" name="tractorNumber" placeholder="Example: TN 20 AB 1234" value={formData.tractorNumber} onChange={handleChange} required /></div>
          <div className="form-group"><label>Experience</label><select name="experience" value={formData.experience} onChange={handleChange} required><option value="">Select Experience</option><option>1 Year</option><option>2 Years</option><option>3 Years</option><option>5 Years</option><option>8 Years</option><option>10+ Years</option></select></div>
          <div className="form-group"><label>Availability</label><select name="availability" value={formData.availability} onChange={handleChange}><option>Available</option><option>Busy</option></select></div>
          <button type="submit" className="register-btn" disabled={loading}>{loading ? "Saving..." : "Register Owner 🚜"}</button>
        </form>
      </div>
    </div>
  );
}
export default TractorOwnerRegister;
