export default function Footer() {
  return (
    <footer style={footerStyle}>

      {/* TOP SECTION */}
      <div style={containerStyle}>

        {/* ABOUT */}
        <div style={boxStyle}>
          <h3>Community Change</h3>
          <p>
            Empowering communities through nutrition training,
            entrepreneurship skills, and sustainable development.
          </p>
        </div>

        {/* SOCIAL MEDIA */}
        <div style={boxStyle}>
          <h3>Follow Us</h3>

          <p>📘 Facebook: Community Change</p>
          <p>📸 Instagram: @communitychange</p>
          <p>🐦 Twitter: @communitychange</p>
          <p>📺 YouTube: Community Change TV</p>
        </div>

        {/* PARTNERS */}
        <div style={boxStyle}>
          <h3>Our Partners</h3>

          <p>• Local Community Groups</p>
          <p>• NGOs in Uganda</p>
          <p>• Agricultural Extension Programs</p>
          <p>• Youth Empowerment Networks</p>
        </div>

      </div>

      {/* BOTTOM */}
      <div style={bottomStyle}>
        <p>© {new Date().getFullYear()} Community Change. All rights reserved.</p>
      </div>

    </footer>
  );
}

/* STYLES */
const footerStyle = {
  marginTop: "50px",
  backgroundColor: "#1b5e20",
  color: "white",
  padding: "40px 20px"
};

const containerStyle = {
  display: "flex",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: "20px",
  maxWidth: "5000px",
  margin: "auto"
};

const boxStyle = {
  flex: "1",
  minWidth: "220px"
};

const bottomStyle = {
  textAlign: "center",
  marginTop: "20px",
  borderTop: "1px solid rgba(255,255,255,0.3)",
  paddingTop: "10px",
  fontSize: "14px"
};