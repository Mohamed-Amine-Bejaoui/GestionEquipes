import React from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const name = localStorage.getItem("name");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("name");
    navigate("/login");
  };

  const goToProducts = () => {
    navigate("/products"); // <-- lien vers la page Products
  };

  return (
    <div style={styles.navbar}>
      <h3>Mon Application</h3>

      {name && (
        <div>
          <span style={{ marginRight: "15px" }}>Bonjour, {name}</span>
          <button onClick={goToProducts} style={{ marginRight: "10px" }}>
            Products
          </button>
          <button onClick={handleLogout}>Logout</button>
        </div>
      )}
    </div>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 20px",
    backgroundColor: "#f0f0f0",
    alignItems: "center"
  }
};

export default Navbar;
