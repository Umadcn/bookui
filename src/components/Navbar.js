import { Button } from "antd";
import { useNavigate } from "react-router-dom";

const Navbar = () => {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("token");

    navigate("/");
  };

  return (
    <div
      style={{
        background: "#FFFFFF" ,
        color: "#212529",
        padding: "15px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}
    >
      <h2>Book Management</h2>

      <Button danger onClick={logout}>
        Logout
      </Button>
    </div>
  );
};

export default Navbar;