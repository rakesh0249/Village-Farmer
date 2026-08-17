import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ownerApi } from "../api";
import "./IrrigationOwnerRegister.css";

function IrrigationOwnerEdit() {
  const { id } = useParams(); const navigate = useNavigate(); const [formData, setFormData] = useState({ owner: "", phone: "", location: "", equipment: "", experience: "", availability: "Available" });
  useEffect(() => { ownerApi.get("irrigation", id).then(({ listing }) => { const user = JSON.parse(localStorage.getItem("villageFarmerUser") || "null"); if (!user || user.id !== listing.ownerId) throw new Error("You can edit only your own equipment details!"); setFormData({ owner: listing.owner, phone: listing.phone, location: listing.location, equipment: listing.equipment || "", experience: listing.experience, availability: listing.availability }); }).catch(error => { alert(error.message); navigate("/irrigation-equipment"); }); }, [id, navigate]);
  const change = e => setFormData({ ...formData, [e.target.name]: e.target.value });
  const submit = async e => { e.preventDefault(); try { await ownerApi.update("irrigation", id, formData); alert("Irrigation Equipment details updated successfully! 💧✅"); navigate("/irrigation-equipment"); } catch (error) { alert(error.message); } };
  return <div className="irrigation-page"><div className="irrigation-card irrigation-register-card"><div className="irrigation-icon">✏️</div><h1>Edit My Equipment</h1><p>Update your irrigation equipment details</p><form onSubmit={submit}><input name="owner" placeholder="Owner Name" value={formData.owner} onChange={change} required /><input name="phone" placeholder="Phone Number" value={formData.phone} onChange={change} required /><input name="location" placeholder="Location" value={formData.location} onChange={change} required /><input name="equipment" placeholder="Equipment Name" value={formData.equipment} onChange={change} required /><input name="experience" placeholder="Experience" value={formData.experience} onChange={change} required /><select name="availability" value={formData.availability} onChange={change}><option>Available</option><option>Busy</option></select><button type="submit">💾 Update Details</button><button type="button" onClick={() => navigate("/irrigation-equipment")}>Cancel</button></form></div></div>;
}
export default IrrigationOwnerEdit;
