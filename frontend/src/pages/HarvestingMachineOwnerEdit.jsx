import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ownerApi } from "../api";
import "./HarvestingMachines.css";

function HarvestingMachineOwnerEdit() {
  const { id } = useParams(); const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", phone: "", location: "", machine: "", model: "", experience: "", availability: "Available" });
  useEffect(() => { ownerApi.get("harvesting", id).then(({ listing }) => { const user = JSON.parse(localStorage.getItem("villageFarmerUser") || "null"); if (!user || user.id !== listing.ownerId) throw new Error("You can edit only your own machine details!"); setFormData({ name: listing.name, phone: listing.phone, location: listing.location, machine: listing.machine || "", model: listing.model || "", experience: listing.experience, availability: listing.availability }); }).catch(error => { alert(error.message); navigate("/harvesting-machines"); }); }, [id, navigate]);
  const change = e => setFormData({ ...formData, [e.target.name]: e.target.value });
  const submit = async e => { e.preventDefault(); try { await ownerApi.update("harvesting", id, formData); alert("Harvesting Machine details updated successfully! 🌾✅"); navigate("/harvesting-machines"); } catch (error) { alert(error.message); } };
  return <div className="harvesting-page"><div className="harvesting-card harvesting-register-card"><div className="harvesting-icon">✏️</div><h1>Edit My Machine</h1><p>Update your harvesting machine details</p><form onSubmit={submit}><input name="name" placeholder="Owner Name" value={formData.name} onChange={change} required /><input name="phone" placeholder="Phone Number" value={formData.phone} onChange={change} required /><input name="location" placeholder="Location" value={formData.location} onChange={change} required /><input name="machine" placeholder="Machine Name" value={formData.machine} onChange={change} required /><input name="model" placeholder="Machine Model" value={formData.model} onChange={change} required /><input name="experience" placeholder="Experience" value={formData.experience} onChange={change} required /><select name="availability" value={formData.availability} onChange={change}><option>Available</option><option>Busy</option></select><button type="submit">💾 Update Details</button><button type="button" onClick={() => navigate("/harvesting-machines")}>Cancel</button></form></div></div>;
}
export default HarvestingMachineOwnerEdit;
