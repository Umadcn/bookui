import { useState } from "react";

import {
  Card,
  Input,
  Button,
  message
} from "antd";

import { Link, useNavigate } from "react-router-dom";

import { apiRequest } from "../services/api";

const Register = () => {

  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(false);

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

  const register = () => {

    if (
      !data.username.trim() ||
      !data.password.trim()
    ) {

      message.error(
        "Username and Password required"
      );

      return;
    }

    setLoading(true);

    apiRequest(
      "/auth/register",
      "POST",
      data
    )

      .then((messageText) => {

        message.success("Registered Successfully");

        navigate("/");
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

      <Card
        title="Register"
        style={{ width: 350 }}
      >

        <Input
          placeholder="Username"
          name="username"
          value={data.username}
          onChange={handleChange}
          style={{
            marginBottom: "10px"
          }}
        />

        <Input.Password
          placeholder="Password"
          name="password"
          value={data.password}
          onChange={handleChange}
          style={{
            marginBottom: "10px"
          }}
        />

        <Button
          type="primary"
          block
          loading={loading}
          onClick={register}
        >
          Register
        </Button>

        <div
          style={{
            marginTop: "10px",
            textAlign: "center"
          }}
        >

          Already have account?

          <Link to="/">
            {" "}Login
          </Link>

        </div>

      </Card>

    </div>
  );
};

export default Register;