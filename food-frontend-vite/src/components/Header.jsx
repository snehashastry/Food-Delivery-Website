import { Link, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out!");
    navigate("/login");
  };

  return (
    <header style={{ padding: 20, borderBottom: "1px solid #ccc" }}>
      <Link to="/">Home</Link> | <Link to="/cart">Cart</Link> |{" "}
      {!isLoggedIn ? (
        <Link to="/login">Login</Link>
      ) : (
        <button
          onClick={handleLogout}
          style={{ background: "none", border: "none", cursor: "pointer", color: "blue" }}
        >
          Logout
        </button>
      )}
    </header>
  );
}

export default Header;
