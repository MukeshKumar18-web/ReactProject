import { useState } from "react";
import Navbar from "../Components/Navbar";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      email === "admin@gmail.com" &&
      password === "1234"
    ) {
      alert("Login Success");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container mt-5">
        <div className="col-md-4 mx-auto">
          <div className="card p-4">
            <h3>Login</h3>

            <form onSubmit={handleSubmit}>
              <input
                className="form-control mb-3"
                type="email"
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
              />

              <input
                className="form-control mb-3"
                type="password"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
              />

              <button className="btn btn-success w-100">
                Login
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;