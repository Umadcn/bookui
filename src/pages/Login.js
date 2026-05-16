import { useState } from "react";
import { Card, Input, Button, message } from "antd";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { apiRequest } from "../services/api";

const Login = () => {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [data, setData] = useState({
    username: "",
    password: ""
  });

  const handleChange = (e) => {

    setData({
      ...data,
      [e.target.name]: e.target.value
    });
  };

  const login = () => {

    if (!data.username.trim() || !data.password.trim()) {
      message.error("Username and Password required");
      return;
    }

    setLoading(true);

    apiRequest(
      "/auth/login",
      "POST",
      data
    )

      .then((result) => {

        if (!result.token) {
          throw new Error("Invalid Token");
        }

        localStorage.setItem("token", result.token);

        message.success("Login Successful");

        navigate("/dashboard");
      })

      .catch((error) => {
        message.error(error.message);
      })

      .finally(() => {
        setLoading(false);
      });
  };

 return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh"
      }}
    >
      <Card title="Login" style={{ width: 350 }}>

        <Input
          placeholder="Username"
          name="username"
          value={data.username}
          onChange={handleChange}
          style={{ marginBottom: "10px" }}
        />

        <Input.Password
          placeholder="Password"
          name="password"
          value={data.password}
          onChange={handleChange}
          style={{ marginBottom: "10px" }}
        />

        <Button
          type="primary"
          block
          loading={loading}
          onClick={login}
        >
          Login
        </Button>

        <div
  style={{
    marginTop: "10px",
    textAlign: "center"
  }}
>

  New User?

  <Link to="/register">
    {" "}Register
  </Link>

</div>

      </Card>
    </div>
  );
};

export default Login;
