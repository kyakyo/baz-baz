import { useState } from "react";
import Footer from "../components/Footer";

export default function Programs() {
  const [selectedProgram, setSelectedProgram] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    location: "",
    comment: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  console.log("Submitting..."); // 

    alert(
      `Registration Submitted!\n
Program: ${selectedProgram}
Name: ${formData.name}
Phone: ${formData.phone}
Location: ${formData.location}
Expectations: ${formData.comment}`
    );

    setFormData({
      name: "",
      phone: "",
      location: "",
      comment: ""
    });

    setSelectedProgram("");
  };

  return (
    <div style={{ fontFamily: "Arial" }}>

      {/* HEADER */}
      <section style={{
        backgroundColor: "#2e7d32",
        color: "white",
        padding: "60px 20px",
        textAlign: "center"
      }}>
        <h1>Our Programmes</h1>
        <p style={{ maxWidth: "700px", margin: "20px auto" }}>
          Choose a programme you would like to join and grow with us.
        </p>
      </section>

      {/* PROGRAM CARDS */}
      <section style={{
        padding: "50px 20px",
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        flexWrap: "wrap"
      }}>

        <div style={cardStyle}>
          <h3>🍲 Nutrition Training</h3>
          <p>Learn healthy feeding, food preparation, and nutrition awareness.</p>
          <button onClick={() => setSelectedProgram("Nutrition Training")} style={buttonStyle}>
            Register
          </button>
        </div>

        <div style={cardStyle}>
          <h3>💼 Entrepreneurship Skills</h3>
          <p>Learn business skills, financial literacy, and startup guidance.</p>
          <button onClick={() => setSelectedProgram("Entrepreneurship Skills")} style={buttonStyle}>
            Register
          </button>
        </div>

        <div style={cardStyle}>
          <h3>📚 Education Support</h3>
          <p>Get mentorship, education support, and youth empowerment.</p>
          <button onClick={() => setSelectedProgram("Education Support")} style={buttonStyle}>
            Register
          </button>
        </div>

      </section>

      {/* FORM */}
      {selectedProgram && (
        <section style={{
          padding: "50px 20px",
          backgroundColor: "#f5f5f5",
          textAlign: "center"
        }}>

          <h2>Register for: {selectedProgram}</h2>

          <form onSubmit={handleSubmit} style={formStyle}>

            <input
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              style={inputStyle}
              required
            />

            <input
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              style={inputStyle}
              required
            />

            <input
              name="location"
              placeholder="Location"
              value={formData.location}
              onChange={handleChange}
              style={inputStyle}
              required
            />

            <textarea
              name="comment"
              placeholder="What do you expect from this programme?"
              value={formData.comment}
              onChange={handleChange}
              style={{ ...inputStyle, height: "100px" }}
            />

            <button type="submit" style={buttonStyle}>
              Submit Registration
            </button>

          </form>
        </section>
      )}

      <Footer />
    </div>
  );
}

/* STYLES */
const cardStyle = {
  width: "280px",
  padding: "20px",
  backgroundColor: "white",
  borderRadius: "10px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  textAlign: "center"
};

const buttonStyle = {
  marginTop: "10px",
  padding: "10px 15px",
  backgroundColor: "#2e7d32",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};

const inputStyle = {
  display: "block",
  margin: "10px auto",
  padding: "10px",
  width: "280px",
  borderRadius: "6px",
  border: "1px solid #ccc"
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center"
};