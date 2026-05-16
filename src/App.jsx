import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Programs from "./pages/Programs";
import Contact from "./pages/Contact";

function App() {
  return (
    <div>

      <nav style={{
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "10px 20px",
  borderBottom: "1px solid #ccc",
  flexWrap: "wrap"
}}>

  {/* LOGO SECTION */}
  <div style={{
    display: "flex",
    alignItems: "center",
    gap: "10px"
  }}>
    <img
      src="/images/logo.jpeg"
      alt="Logo"
      style={{
        height: "45px",
        width: "45px",
        borderRadius: "50%",
        objectFit: "cover"
      }}
    />

    <h2 style={{
      margin: 0,
      color: "#2e7d32",
      fontSize: "20px"
    }}>
      United for Change
    </h2>
  </div>

  {/* NAV LINKS */}
  <div style={{
    display: "flex",
    gap: "15px",
    flexWrap: "wrap"
  }}>
    <Link to="/">Home</Link>
    <Link to="/about">About</Link>
    <Link to="/programs">Programs</Link>
    <Link to="/contact">Contact</Link>
  </div>

</nav>

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

    </div>
  );
}

export default App;