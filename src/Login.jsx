
import { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router";

import logo from "./image/logo.png";

export default function Login({showRole}) {
     const navigate = useNavigate();

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();

        setError("");
        setLoading(true);

        const formData = new FormData(e.target);

        try {
            const response = await fetch(
                "https://lostfoundproject.free.je/backend/login.php",
                {
                    method: "POST",
                    credentials: "include",
                    body: formData
                }
            );

            const result = await response.json();

            console.log("Login response:", result);

            if (!response.ok || !result.login) {
                setError(result.message || "Invalid email or password.");
                return;
            }

            
           showRole(result.role);
          if(result.login){
             navigate("/dashboard");
          }
           
            

        } catch (err) {
            console.error("Login error:", err);
            setError("Unable to connect to the server. Please try again.");
        } finally {
            setLoading(false);
        }
    }


  
  return (
    <main className="login-page">
      <section className="login-card">

        <div className="login-brand">
          <img src={logo} alt="CvSU Logo" />

          <div>
            <h1>CVSU</h1>
            <h2>BACOOR</h2>
          </div>
        </div>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            name="email"
            placeholder="Email"
            required
          />

          <div className="password-group">
            <input
              type="password"
              name="password"
              placeholder="Password"
              required
            />

           <div > <a href="/reset"  style={{color: "blue"}}>
              reset password |
            </a> 
            <a href="/signin" style={{color: "blue"}}>signin</a></div>
          </div>
          {
            error && <p style={{color: "red"}}>{error}</p>
          }

          <button type="submit">
            Login
          </button>

        </form>

      </section>
    </main>
  );
}
