import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ownerApi } from "../api";
import "./HarvestingMachineownerRegister.css";

function HarvestingMachineOwnerRegister() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", phone: "", location: "", machine: "", model: "", experience: "", availability: "Available" });
  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });
  const submit = async e => { e.preventDefault(); try { await ownerApi.create("harvesting", formData); alert("Harvesting Machine Owner Registered Successfully! 🌾🚜"); navigate("/harvesting-machines"); } catch (error) { alert(error.message); } };
  return <div className="harvesting-register-page"><div className="harvesting-register-card"><div className="harvesting-register  -icon">🌾</div><h1>Register Harvesting Machine</h1><p>Add your machine and owner details</p><form onSubmit={submit}><input name="name" placeholder="Owner Name" value={formData.name} onChange={handleChange} required /><input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required /><input name="location" placeholder="Location" value={formData.location} onChange={handleChange} required /><input name="machine" placeholder="Machine Name" value={formData.machine} onChange={handleChange} required /><input name="model" placeholder="Machine Model" value={formData.model} onChange={handleChange} required /><input name="experience" placeholder="Experience (Example: 5 Years)" value={formData.experience} onChange={handleChange} required /><select name="availability" value={formData.availability} onChange={handleChange}><option>Available</option><option>Busy</option></select><button type="submit">Register Owner 🌾</button></form></div></div>;
}
export default HarvestingMachineOwnerRegister;
