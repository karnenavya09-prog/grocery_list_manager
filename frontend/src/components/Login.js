import { useState, useEffect } from "react";

function Login({ setIsLoggedIn }) {
  const [username, setUser] = useState("");
  const [password, setPass] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔐 Check login status on load
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("loggedIn");
    if (isLoggedIn === "true") {
      setIsLoggedIn(true);
    }
  }, [setIsLoggedIn]);

  const login = async () => {
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5001/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const data = await res.json();

      if (data.status === "Login success") {
        alert("Login successful ✅");

        // ⭐ SAVE SESSION
        localStorage.setItem("loggedIn", "true");

        // ⭐ UPDATE APP STATE
        setIsLoggedIn(true);
      } else {
        alert("Invalid username or password ❌");
      }
    } catch (err) {
      console.error("ERROR:", err);
      alert("Server not reachable 🚫");
    }

    setLoading(false);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>🔐 Login</h2>

      <input
        placeholder="Username"
        onChange={(e) => setUser(e.target.value)}
        style={{ padding: "8px", marginRight: "10px", borderRadius: "5px" }}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPass(e.target.value)}
        style={{ padding: "8px", marginRight: "10px", borderRadius: "5px" }}
      />

      <button
        onClick={login}
        disabled={loading}
        style={{
          background: loading ? "gray" : "#2575fc",
          color: "white",
          padding: "8px 15px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        {loading ? "Logging in..." : "Login 🔐"}
      </button>

      <p style={{ marginTop: "30px", color: "gray" }}>
        © Grocery List Manager Project
      </p>
    </div>
  );
}

export default Login;