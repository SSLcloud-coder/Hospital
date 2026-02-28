import React, { useEffect, useState } from "react";

const Home = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_BASE_URL = process.env.REACT_APP_API_URL;

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/Doctor`);

        if (!response.ok) {
          throw new Error("Failed to fetch doctors");
        }

        const data = await response.json();
        setDoctors(data);
      } catch (err) {
        console.error("Error fetching doctors:", err);
        setError("Unable to load doctors. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, [API_BASE_URL]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome to Mera Hospital</h1>
      <p>We provide 24/7 emergency and healthcare services.</p>

      <h2 style={{ marginTop: "30px" }}>Our Doctors</h2>

      {loading && <p>Loading doctors...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && doctors.length === 0 && (
        <p>No doctors available.</p>
      )}

      {!loading &&
        doctors.map((doc) => (
          <div
            key={doc.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              margin: "15px 0",
              borderRadius: "8px",
              backgroundColor: "#f9f9f9",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
            }}
          >
            <h3>{doc.name}</h3>

            <p><strong>Specialization:</strong> {doc.specialization}</p>
            <p><strong>Department:</strong> {doc.department}</p>
            <p><strong>Qualification:</strong> {doc.qualification}</p>
            <p><strong>Experience:</strong> {doc.experience} Years</p>
            <p><strong>Consultation Fees:</strong> ₹{doc.fees}</p>
            <p><strong>Available Days:</strong> {doc.availableDays}</p>
            <p><strong>Phone:</strong> {doc.phone}</p>
            <p><strong>Email:</strong> {doc.email}</p>
          </div>
        ))}
    </div>
  );
};

export default Home;
