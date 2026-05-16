import Footer from "../components/Footer";
export default function About() {
  return (
    <div style={{ fontFamily: "Arial" }}>

      {/* HERO SECTION */}
      <section style={{
        backgroundColor: "#2e7d32",
        color: "white",
        padding: "60px 20px",
        textAlign: "center"
      }}>
        <h1>About Us</h1>

        <p style={{
          maxWidth: "10000px",
          margin: "20px auto",
          lineHeight: "1.8"
        }}>
         WE, the founding members of the Baz & Baz Foundation (hereinafter referred to as "the 
Foundation" or "BBF"), bound together by a shared passion for community empowerment and 
sustainable development in the Tooro Region of Western Uganda;
BELIEVING that lasting transformation begins when community members are equipped with 
practical, hands-on skills, innovative thinking, and an entrepreneurial spirit that enables them to 
change their own lives;
RECOGNISING that change-making is most powerful when driven by community hands, 
community hearts, and community minds, co-created with committed partners from within 
Uganda and across the world;
INSPIRED by a partnership born in farmer training and change-making that united Bazira Tadeo 
a food systems expert, social entrepreneur, youth mentor, and global changemaker with Jeanette 
Bazuin a professional project planner, program leader, and design tutor at Cibap Design School, 
The Netherlands and further strengthened by the visual communication expertise of Derrick 
Mugume and the digital technology skills of Kyakyo Sharon;
COMMITTED to entering partner communities in the Tooro Region and launching community 
development initiatives centered on hands-on skills training, innovation, and entrepreneurship as 
engines of community change;
PURSUANT to the Non-Governmental Organizations Act, 2016, the Trustees Act (Cap. 164), and 
all other applicable laws of the Republic of Uganda;
DO HEREBY ESTABLISH this Constitution as the supreme governing document of the Baz & BAz foundation
        </p>
      </section>

      {/* MISSION & VISION */}
      <section style={{
        padding: "50px 20px",
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        flexWrap: "wrap"
      }}>

        {/* MISSION */}
        <div style={cardStyle}>
          <h2>🌍 Our Mission</h2>
          <p>
            To work hand-in-hand with partner communities by initiating and sustaining community 
development programmes that equip people with hands-on skills, innovation tools, and 
entrepreneurship know-how using participatory approaches and cross-cultural collaboration to 
enable sustainable, community-owned change.
          </p>
        </div>

        {/* VISION */}
        <div style={cardStyle}>
          <h2>✨ Our Vision</h2>
          <p>
            We envision communities that are self-reliant where every person possesses the practical skills, 
entrepreneurial mindset, and collaborative spirit to transform their own livelihood and drive 
lasting community change.
          </p>
        </div>

      </section>

      {/* WHAT WE DO */}
      <section style={{
        padding: "50px 20px",
        backgroundColor: "#f5f5f5",
        textAlign: "center"
      }}>

        <h2>What We Do</h2>

        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "30px"
        }}>

          <div style={serviceStyle}>
            <h3>🍲 Nutrition Training</h3>
            <p>We teach healthy eating and food security practices.</p>
          </div>

          <div style={serviceStyle}>
            <h3>💼 Entrepreneurship</h3>
            <p>We equip youth and women with business skills.</p>
          </div>

          <div style={serviceStyle}>
            <h3>📚 Education Support</h3>
            <p>We support learning, mentorship and youth development.</p>
          </div>

        </div>

      </section>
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

const serviceStyle = {
  width: "250px",
  padding: "20px",
  backgroundColor: "white",
  borderRadius: "10px",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
};

