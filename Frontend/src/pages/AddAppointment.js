import React, { useState, useEffect } from "react";

const AddAppointment = () => {
  const [patientName, setPatientName] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [date, setDate] = useState("");
  const [appointments, setAppointments] = useState([]);

  const API_BASE_URL = process.env.REACT_APP_API_URL;

  const fetchAppointments = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/Appointment`);
      const data = await response.json();
      setAppointments(data);
    } catch (error) {
      console.error("Error fetching appointments:", error);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await fetch(`${API_BASE_URL}/Appointment`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          patientName,
          doctorName,
          date
        })
      });

      setPatientName("");
      setDoctorName("");
      setDate("");

      fetchAppointments();
    } catch (error) {
      console.error("Error saving appointment:", error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Book Appointment</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Patient Name"
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
          required
        />
        <br /><br />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
        <br /><br />

        <input
          type="text"
          placeholder="Doctor Name"
          value={doctorName}
          onChange={(e) => setDoctorName(e.target.value)}
          required
        />
        <br /><br />

        <button type="submit">Submit</button>
      </form>

      <h2 style={{ marginTop: "30px" }}>Appointment List</h2>

      {appointments.length === 0 && <p>No appointments yet.</p>}

      {appointments.map((appt) => (
        <div key={appt.id} style={{
          border: "1px solid #ccc",
          padding: "10px",
          margin: "10px 0"
        }}>
          <p><strong>Patient:</strong> {appt.patientName}</p>
          <p><strong>Doctor:</strong> {appt.doctorName}</p>
          <p><strong>Date:</strong> {appt.date}</p>
        </div>
      ))}
    </div>
  );
};

export default AddAppointment;
