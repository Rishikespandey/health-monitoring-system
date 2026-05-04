import React from "react";
import SensorChart from "../components/SensorChart";
import SensorTable from "../components/SensorTable";
import "./Dashboard.css"; // Add this line to import your custom CSS

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Health Monitoring Dashboard</h1>
      <div className="chart-section">
        <SensorChart />
      </div>
      <h2 className="table-title">Sensor Data Table</h2>
      <div className="table-section">
        <SensorTable />
      </div>
    </div>
  );
};

export default Dashboard;
