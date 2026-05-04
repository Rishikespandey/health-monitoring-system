import React, { useEffect, useState } from "react";
import axios from "axios";
import "./SensorTable.css"; // Import CSS file

const SensorTable = () => {
  const [sensorData, setSensorData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/sensor/data");
        setSensorData(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();

    // Set interval to fetch every 3 seconds
    const interval = setInterval(() => {
      fetchData();
    }, 3000);

    return () => clearInterval(interval); // Clean up interval on unmount
  }, []);

  return (
    <div className="sensor-table-container">
      <table className="sensor-table">
        <thead>
          <tr>
            <th>Timestamp</th>
            <th>Temperature (°C)</th>
            <th>Heart Rate (BPM)</th>
            <th>Oxygen Level (SpO₂ %)</th>
          </tr>
        </thead>
        <tbody>
          {sensorData.map((data, index) => (
            <tr key={index}>
              <td>{new Date(data.timestamp).toLocaleString()}</td>
              <td>{data.temperature}</td>
              <td>{data.heartRate}</td>
              <td>{data.spo2}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SensorTable;
