import "./FarmEquipment.css";
import { Link } from "react-router-dom";

function FarmEquipment() {
  return (
    <div className="farm-equipment-page">

      <section className="equipment-hero">
        <h1>Farm Equipment 🚜</h1>

        <p>
          Modern farming equipment to make agricultural
          work easier, faster and more efficient.
        </p>
      </section>

      <section className="equipment-content">

        <h2>Farm Equipment</h2>

        <p>
          Discover useful agricultural machines and tools
          that help farmers save time, reduce effort and
          improve productivity.
        </p>

        <div className="equipment-cards">

          <div className="equipment-card">
            <span>🚜</span>
            <h3>Tractors</h3>
            <p>
              Powerful tractors for ploughing, transporting
              and other farming activities.
            </p>
            <Link to="/tractor-owners"className="equipment-btn">
            View Tractors
            </Link>
          </div>

          <div className="equipment-card">
            <span>🌾</span>
            <h3>Harvesting Machines</h3>
            <p>
              Modern machines designed to make harvesting
              faster and easier.
            </p>
            <Link to="/harvesting-machines"className="equipment-btn">
              View Machines 
            </Link>
          </div>

          <div className="equipment-card">
            <span>💧</span>
            <h3>Irrigation Equipment</h3>
            <p>
              Equipment that helps provide water efficiently
              to crops.
            </p>
            <Link to="/irrigation-equipment"  className="equipment-btn">
              View Equipment
            </Link>
          </div>

          <div className="equipment-card">
            <span>🛠️</span>
            <h3>Farming Tools</h3>
            <p>
              Useful tools for everyday agricultural work
              and farm maintenance.
            </p>
            <Link to="/farming-tools"className="equipment-btn">
            View Tools 
            </Link>
          </div>

        </div>

      </section>

    </div>
  );
}

export default FarmEquipment;