import Footer from "../components/Footer";

export default function Contact() {
  return (
    <div style={{ fontFamily: "Arial" }}>

      {/* HEADER */}
      <section style={{
        backgroundColor: "#2e7d32",
        color: "white",
        padding: "60px 20px",
        textAlign: "center"
      }}>
        <h1>Contact Us</h1>

        <p style={{
          maxWidth: "700px",
          margin: "20px auto"
        }}>
          We would love to hear from you. Reach out for partnerships,
          training requests, or community support.
        </p>
      </section>

      {/* CONTACT SECTION */}
      <section style={{
        padding: "50px 20px",
        display: "flex",
        justifyContent: "center",
        gap: "40px",
        flexWrap: "wrap"
      }}>

        {/* CONTACT FORM */}
        <div style={cardStyle}>
          <h2>Send a Message</h2>

          <input placeholder="Your Name" style={inputStyle} />
          <input placeholder="Email Address" style={inputStyle} />
          <input placeholder="Subject" style={inputStyle} />

          <textarea
            placeholder="Your Message"
            style={{
              ...inputStyle,
              height: "120px",
              resize: "none"
            }}
          />

          <button style={buttonStyle}>
            Send Message
          </button>
        </div>

        {/* CONTACT INFO */}
        <div style={cardStyle}>
          <h2>Get In Touch</h2>

          <p>📍 Location: Uganda</p>
          <p>📞 Phone: +256 7XX XXX XXX</p>
          <p>📧 Email: info@communitychange.org</p>

          <hr style={{ margin: "15px 0" }} />

          <p>
            Follow us for updates on training programs,
            community outreach, and events.
          </p>
        </div>

      </section>

      {/* ✅ FOOTER GOES HERE */}
      <Footer />

    </div>
  );
}

/* STYLES */
const cardStyle = {
  width: "300px",
  padding: "20px",
  backgroundColor: "white",
  borderRadius: "10px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc"
};

const buttonStyle = {
  marginTop: "15px",
  padding: "10px 15px",
  backgroundColor: "#2e7d32",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  width: "100%"
};