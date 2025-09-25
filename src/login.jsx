import { useNavigate } from "react-router-dom";
import { useState } from "react";
export default function Login() {
  const navigate = useNavigate();
  const [login, setLogin] = useState({ email: "", password: "" });

  const [error, setError] = useState([]);
  const email = localStorage.getItem("setemail");

  const password = localStorage.getItem("setpassword");

  const handleSubmit = (e) => {
    let newerror = [];
    e.preventDefault();
    if (login.email !== email) {
      newerror.email = "enter correct email   ";
      newerror.password = "enter correct password ";

    } else if (login.password !== password) {
         newerror.email = "enter correct email   ";
      newerror.password = "enter correct password ";
    } else {
      navigate("/home");
    }

    return setError(newerror);
  };

  return (
    <>
      <h1 style={{ color: "green", fontSize: "20px" }}>
        Now login with correct email and password
      </h1>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="email"
          onChange={(e) => {
            setLogin({ ...login, email: e.target.value });
          }}
          required
        />
        <p style={{ color: "red" }}>{error.email}</p>
        <input
          type="password"
          placeholder="password"
          onChange={(e) => {
            setLogin({ ...login, password: e.target.value });
          }}
          required
        />

        <p style={{ color: "red" }}>{error.password}</p>
        <button
          type="submit"
          style={{
            color: "white",
            backgroundColor: "green",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Login
        </button>
      </form>
    </>
  );
}
