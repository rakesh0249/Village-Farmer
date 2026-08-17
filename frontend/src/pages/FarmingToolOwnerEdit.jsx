import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ownerApi } from "../api";
import "./FarmingToolOwnerRegister.css";

function FarmingToolOwnerEdit() {
  const { id } = useParams(); const navigate = useNavigate(); const [formData, setFormData] = useState({ owner: "", tool: "", location: "", phone: "", experience: "", availability: "Available" });
  useEffect(() => { ownerApi.get("farming-tool", id).then(({ listing }) => { const user = JSON.parse(localStorage.getItem("villageFarmerUser") || "null"); if (!user || user.id !== listing.ownerId) throw new Error("You can edit only your own farming tool details!"); setFormData({ owner: listing.owner, tool: listing.tool || "", location: listing.location, phone: listing.phone, experience: listing.experience, availability: listing.availability }); }).catch(error => { alert(error.message); navigate("/farming-tools"); }); }, [id, navigate]);
  const change = e => setFormData({ ...formData, [e.target.name]: e.target.value });
  const submit = async e => { e.preventDefault(); try { await ownerApi.update("farming-tool", id, formData); alert("Owner details updated successfully! ✅"); navigate("/farming-tools"); } catch (error) { alert(error.message); } };
  return <div className="tool-register-page"><div className="tool-register-card"><div className="tool-register-icon">✏️</div><h1>Edit Owner Details</h1><p>Update your farming tool details</p><form onSubmit={submit}><input name="owner" placeholder="Owner Name" value={formData.owner} onChange={change} required /><input name="tool" placeholder="Farming Tool Name" value={formData.tool} onChange={change} required /><input name="location" placeholder="Location" value={formData.location} onChange={change} required /><input name="phone" placeholder="Phone Number" value={formData.phone} onChange={change} required /><input name="experience" placeholder="Experience" value={formData.experience} onChange={change} required /><select name="availability" value={formData.availability} onChange={change}><option>Available</option><option>Busy</option></select><button type="submit">Update Details</button><button type="button" onClick={() => navigate("/farming-tools")}>Cancel</button></form></div></div>;
}
export default FarmingToolOwnerEdit;
