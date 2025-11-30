import { createContext, useContext, useState } from "react";

const API = "https://fsa-jwt-practice.herokuapp.com";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState();
  const [location, setLocation] = useState("GATE");

  // TODO: signup
  const signup = async (username) => {
    try {
      const response = await fetch(`${API}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username }),
      });
      if (!response.ok) throw new Error("Signup failed");
      const data = await response.json();
      setToken(data.token);
      setLocation("TABLET");
    } catch (err) {
      console.error("Signup error:", err);
    }
  };
  // TODO: authenticate
  const authenticate = async () => {
    if (!token) throw new Error("No token available");

    try {
      const response = await fetch(`${API}/authenticate`, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Authentication failed");
      const data = await response.json();
      console.log(data.message);
      setLocation("TUNNEL");
    } catch (err) {
      console.error("Authentication error:", err);
      throw err;
    }
  };
  const value = { location, signup, authenticate };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw Error("useAuth must be used within an AuthProvider");
  return context;
}
