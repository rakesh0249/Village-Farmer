import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ownerApi } from "../api";
import "./IrrigationOwnerRegister.css";

function IrrigationOwnerRegister() {
  const navigate = useNavigate(); const [formData, setFormData] = useState({ owner: "", phone: "", location: "", equipment: "", experience: "", availability: "Available" });
  const change = e => setFormData({ ...formData, [e.target.name]: e.target.value });
  const submit = async e => { e.preventDefault(); try { await ownerApi.create("irrigation", formData); alert("Irrigation Equipment Owner Registered Successfully! 💧🌾"); navigate("/irrigation-equipment"); } catch (error) { alert(error.message); } };
  return <div className="irrigation-page"><div className="irrigation-card irrigation-register-card"><div className="irrigation-icon">💧</div><h1>Register Irrigation Equipment</h1><p>Add your equipment and owner details</p><form onSubmit={submit}><input name="owner" placeholder="Owner Name" value={formData.owner} onChange={change} required /><input name="phone" placeholder="Phone Number" value={formData.phone} onChange={change} required /><input name="location" placeholder="Location" value={formData.location} onChange={change} required /><input name="equipment" placeholder="Equipment Name" value={formData.equipment} onChange={change} required /><input name="experience" placeholder="Experience (Example: 5 Years)" value={formData.experience} onChange={change} required /><select name="availability" value={formData.availability} onChange={change}><option>Available</option><option>Busy</option></select><button type="submit">Register Owner 💧</button></form></div></div>;
}
export default IrrigationOwnerRegister;
