import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); 
    setIsLoading(true);

    try {
      const response = await api.post("/auth/login", { email, password });
      const { token, ...userData } = response.data;

      login(userData, token);
      navigate("/dashboard");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || "Login failed. Please check your credentials.");
      } else {
        setError("An unexpected error occurred. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "100px auto", padding: "20px", fontFamily: "sans-serif", border: "1px solid #ccc", borderRadius: "8px" }}>
      <h2>Sign In</h2>
      
      {error && <p style={{ color: "red", backgroundColor: "#ffe6e6", padding: "10px", borderRadius: "4px" }}>{error}</p>}
      
      <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "15px", marginTop: "20px" }}>
        <input 
          type="email" 
          placeholder="Email address" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
          style={{ padding: "10px", fontSize: "16px" }}
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
          style={{ padding: "10px", fontSize: "16px" }}
        />
        <button 
          type="submit" 
          disabled={isLoading}
          style={{ 
            padding: "10px", 
            backgroundColor: isLoading ? "#ccc" : "#007bff", 
            color: "white", 
            border: "none", 
            borderRadius: "4px", 
            fontSize: "16px",
            cursor: isLoading ? "not-allowed" : "pointer" 
          }}
        >
          {isLoading ? "Signing in..." : "Login"}
        </button>
      </form>

      <p style={{ marginTop: "20px", textAlign: "center", fontSize: "14px" }}>
        Don't have an account? <Link to="/register" style={{ color: "#007bff", textDecoration: "none" }}>Register here</Link>
      </p>
    </div>
  );
};

export default Login;