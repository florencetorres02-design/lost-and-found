
import { useState } from "react";
import { useNavigate } from "react-router";
import "./Singin.css";

export default function Singin() {
  const [error, setError] = useState(null);
  const [email, setEmail] = useState("");
  const emailRegex = /^[a-zA-Z0-9._%+-]+@cvsu\.com$/;
  const navigate = useNavigate();


async function handleSubmit(e) {
    e.preventDefault();

    if (!emailRegex.test(email)) {
        setError("Invalid email. Only CvSU email addresses (@cvsu.com) are allowed.");
        return;
    }

    const formData = new FormData(e.target);

    try {
        const response = await fetch(
            "http://localhost/backend/register.php",
            {
                method: "POST",
                body: formData
            }
        );

        const result = await response.json();

        console.log(result);

        if (!response.ok || !result.status) {
            setError(result.message || "Registration failed.");
            return;
        }

        setError(null);
        navigate("/");

    } catch (error) {
        console.error("Registration failed:", error);
        setError("Unable to connect to the server.");
    }
}


  return (
    <main className="signup-page">

      <section className="signup-card">

        <h1>CREATE ACCOUNT</h1>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="firstname"
            placeholder="firstname"
            required
          />

          <input
            type="text"
            name="lastname"
            placeholder="lastname"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="email"
            required
             onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            type="password"
            name="password"
            placeholder="password"
            required
           
          />

          {
            error && <p style={{color: "red"}}>{error}</p>
          }
          <button type="submit">
            CREATE
          </button>

        </form>

      </section>

    </main>
  );
}
