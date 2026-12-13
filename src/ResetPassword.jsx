
import { useState } from "react";
import "./ResetPassword.css";
import { useNavigate } from "react-router";

export default function ResetPassword() {
  const [email, setEmail] = useState(null);
  const [password, setPassword] = useState(null);
  const [confirmPassword, setConfirmPassword] = useState(null);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  async function handleReset(e) {
     e.preventDefault();
     if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
     }

     console.log({
      email,
      password,
      confirmPassword
     });

     const response = await fetch("http://localhost/backend/reset.php", {
      method: "PATCH",
      headers: {
      "Content-Type": "application/json"
     },
     body: JSON.stringify({
     email: email,
     password: confirmPassword
     })
     });
    
     const result = await response.json();
     setMessage(result.message);
     console.log(result);
     if(result.isSucessfull) navigate("/");
     };

  return (
    <main className="reset-page">

      <section className="reset-card">

        <h1>RESET PASSWORD</h1>

        <form onSubmit={handleReset}>

          <input
            type="email"
            onChange={(e)=> setEmail(e.target.value)}
            placeholder="Enter Your Email"
            required
          />

          <input
            type="password"
            onChange={(e)=> setPassword(e.target.value)}
            placeholder="Enter New Password"
            required
          />

          <input
            type="password"
             onChange={(e)=> setConfirmPassword(e.target.value)}
            placeholder="Confirm Password"
            required
          />
          <p style={{color: "red"}}>{message}</p>
         
          

          <button type="submit">
            Reset
          </button>

        </form>

      </section>

    </main>
  );
}
