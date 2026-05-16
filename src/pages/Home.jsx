import Footer from "../components/Footer";
export default function Home() {
  return (
    <div style={{ fontFamily: "Arial" }}>

      {/* HERO SECTION */}
      <section style={{
        position: "relative",
        height: "350px",
        overflow: "hidden",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center"
      }}>

        {/* BACKGROUND IMAGE */}
        <img
          src="/images/img7.jpg"
          alt="community"
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.5
          }}
        />

        {/* OVERLAY */}
        <div style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.5)"
        }}></div>

        {/* TEXT */}
        <div style={{ zIndex: 1 }}>
          <h1 style={{ fontSize: "32px" }}>
            BAZ & BAZ UNITED FOR CHANGE
          </h1>

          <p style={{ fontSize: "16px", maxWidth: "700px" }}>
            Empowering communities through nutrition training,
            entrepreneurship skills, and sustainable development.
          </p>

          <a href="/programs">
            <button style={{
              marginTop: "15px",
              padding: "10px 20px",
              backgroundColor: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              color: "#2e7d32"
            }}>
              Join a Programme
            </button>
          </a>
        </div>

      </section>

      {/* PROGRAMMES SECTION */}
      <section style={{
        padding: "50px 20px",
        textAlign: "center"
      }}>

        <h2>Our Programmes</h2>

        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "20px"
        }}>

          <div style={cardStyle}>
            <h3>🍲 Nutrition Training</h3>
            <p>Teaching healthy eating and food security in communities.</p>
          </div>

          <div style={cardStyle}>
            <h3>💼 Entrepreneurship</h3>
            <p>Equipping youth and women with business skills.</p>
          </div>

          <div style={cardStyle}>
            <h3>📚 Education Support</h3>
            <p>Supporting sustainable development initiatives.</p>
          </div>

        </div>
      </section>

      {/* GALLERY */}
      <section style={{
        padding: "60px 20px",
        backgroundColor: "#f5f5f5",
        textAlign: "center"
      }}>

        <h2>Community Impact Gallery</h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "15px",
          marginTop: "20px"
        }}>
          <img src="/images/img0.jpg" style={imgStyle} />
          <img src="/images/img2.jpg" style={imgStyle} />
          <img src="/images/img3.jpg" style={imgStyle} />
          <img src="/images/img4.jpg" style={imgStyle} />
          <img src="/images/img5.jpg" style={imgStyle} />
          <img src="/images/img6.jpg" style={imgStyle} />
          <img src="/images/img7.jpg" style={imgStyle} />
        </div>

      </section>
<Footer />
    </div>
  );
}

/* STYLES */
const cardStyle = {
  width: "250px",
  padding: "20px",
  borderRadius: "10px",
  backgroundColor: "white",
  boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
};

const imgStyle = {
  width: "100%",
  height: "200px",
  objectFit: "cover",
  borderRadius: "10px"
};
