import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./component/navbar/Navbar";
import Footer from "./component/footer/Footer";

import ProtectedRoute from "./pages/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import AIFarmerAssistant from "./pages/AIFarmerAssistant";
import Contact from "./pages/Contact";
import FarmersHub from "./pages/FarmersHub";
import SmartFarming from "./pages/SmartFarming";
import FarmEquipment from "./pages/FarmEquipment";
import CropGuidance from "./pages/CropGuidance";
import FreshProducts from "./pages/FreshProducts";
import WaterManagement from "./pages/WaterManagement";
import FarmerSupport from "./pages/FarmerSupport";
import DiscoverMore from "./pages/DiscoverMore";
import LearnMore from "./pages/LearnMore";
import AboutLearnMore from "./pages/AboutLearnMore";
import TractorOwners from "./pages/TractorOwners";
import HarvestingMachines from "./pages/HarvestingMachines";
import FarmingTools from "./pages/FarmingTools";
import IrrigationEquipment from "./pages/IrrigationEquipment";
import TractorOwnerRegister from "./pages/TractorOwnerRegister";
import HarvestingMachineRegister from "./pages/HarvestingMachineRegister";
import IrrigationOwnerRegister from "./pages/IrrigationOwnerRegister";
import FarmingToolOwnerRegister from "./pages/FarmingToolOwnerRegister";
import FarmingToolOwnerEdit from "./pages/FarmingToolOwnerEdit";
import TractorOwnerEdit from "./pages/TractorOwnerEdit";
import HarvestingMachineOwnerRegister from "./pages/HarvestingMachineOwnerRegister";
import HarvestingMachineOwnerEdit from "./pages/HarvestingMachineOwnerEdit";
import IrrigationOwnerEdit  from "./pages/IrrigationOwnerEdit";
function App() {
  return (
    <BrowserRouter>

      <Routes>
        <Route path="/login"element={<Login />}/>
        <Route path="/register"element={<Register />}/>
        <Route path="/*"element={
          <ProtectedRoute>  <>  <Navbar />
          
          <Routes>

          <Route path="/profile" element={<Profile />}/>
          <Route path="/settings"element={<Settings />}/>
          <Route path="/" element={<Home />}/>
          <Route path="/ai-farmer-assistant"element={<AIFarmerAssistant />}/>
          <Route path="/about" element={<About />}/>
          <Route path="/services" element={<Services />}/>
          <Route path="/contact" element={<Contact />}/>
          <Route path="/farmers-hub" element={<FarmersHub />}/>
          <Route path="/smart-farming" element={<SmartFarming />}/>
          <Route path="/farm-equipment" element={<FarmEquipment />}/>
          <Route path="/crop-guidance" element={<CropGuidance />}/>
          <Route path="/fresh-products" element={<FreshProducts />}/>
          <Route path="/water-management" element={<WaterManagement />}/>
          <Route path="/farmer-support" element={<FarmerSupport />}/>
          <Route path="/discover-more" element={<DiscoverMore />}/>
          <Route path="/learn-more" element={<LearnMore />}/>
          <Route path="/about-learn-more" element={<AboutLearnMore />}/>
          <Route path="/tractor-owners" element={<TractorOwners />}/>
          <Route path="/harvesting-machines" element={<HarvestingMachines />}/>
          <Route path="/farming-tools" element={<FarmingTools />}/>
          <Route path="/irrigation-equipment" element={<IrrigationEquipment />}/>
          <Route path="/tractor-owner-register" element={<TractorOwnerRegister />}/>
          <Route path="/harvesting-machine-register"element={<HarvestingMachineRegister />}/>
          <Route path="/irrigation-owner-register"element={<IrrigationOwnerRegister />}/>
          <Route path="/farming-tool-owner-register" element={<FarmingToolOwnerRegister />}/>
          <Route path="/farming-tool-owner-edit/:id"element={<FarmingToolOwnerEdit />}/>
          <Route path="/tractor-owner-edit/:id"element={<TractorOwnerEdit />}/>
          <Route path="/harvesting-machine-owner-register"element={<HarvestingMachineOwnerRegister />}/>
          <Route path="/harvesting-machine-owner-edit/:id" element={<HarvestingMachineOwnerEdit />}/>
          <Route path="/irrigation-owner-edit/:id" element={<IrrigationOwnerEdit />}/>

                
                </Routes>

                <Footer />

              </>

            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;