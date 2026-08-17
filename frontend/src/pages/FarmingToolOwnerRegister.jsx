import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ownerApi } from "../api";
import "./FarmingToolOwnerRegister.css";

function FarmingToolOwnerRegister() {
  const navigate = useNavigate(); const [formData, setFormData] = useState({ owner: "", tool: "", location: "", phone: "", experience: "", availability: "Available" });
  const change = e => setFormData({ ...formData, [e.target.name]: e.target.value });
  const submit = async e => { e.preventDefault(); try { await ownerApi.create("farming-tool", formData); alert("Farming Tool Owner Registered Successfully! 🛠️🌾"); navigate("/farming-tools"); } catch (error) { alert(error.message); } };
  return <div className="tool-register-page"><div className="tool-register-card"><div className="tool-register-icon">🛠️</div><h1>Register Farming Tool</h1><p>Add your farming tool owner details</p><form onSubmit={submit}><input name="owner" placeholder="Owner Name" value={formData.owner} onChange={change} required /><input name="tool" placeholder="Farming Tool Name" value={formData.tool} onChange={change} required /><input name="location" placeholder="Location" value={formData.location} onChange={change} required /><input name="phone" placeholder="Phone Number" value={formData.phone} onChange={change} required /><input name="experience" placeholder="Experience (Example: 5 Years)" value={formData.experience} onChange={change} required /><select name="availability" value={formData.availability} onChange={change}><option>Available</option><option>Busy</option></select><button type="submit">Register Owner</button></form></div></div>;
}
export default FarmingToolOwnerRegister;
