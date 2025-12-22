"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import React from "react";
import Link from "next/link";       
export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
        headers: { "Content-Type": "application/json" },
      });

      if (res.ok) {
        router.push("/dashboard");
        router.refresh();
      } else {
        const data = await res.json();
        setError(data.error || "Invalid credentials");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
             <Link 
            href="/"
            style={{ cursor: "pointer" }}
            >
           {/* Logo Section */}
            <div style={styles.logoWrapper}>
           
            <img 
                src="/fav.png" 
                alt="CAGS Logo" 
                width={50} 
                height={50}
                />
            
            </div>
          <h1 style={styles.title}>CAGS</h1></Link>    
          <p style={styles.subtitle}>Secure Portal Access</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          {error && <div style={styles.errorBox}>{error}</div>}

          <button 
            type="submit" 
            disabled={loading} 
            style={{...styles.button, opacity: loading ? 0.7 : 1}}
          >
            {loading ? "Authenticating..." : "Sign In"}
          </button>
        </form>

        <p style={styles.footer}>
          Authorized Personnel Only
        </p>
      </div>
    </div>
  );
}

// Modern UI Styles
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    padding: "20px",
    fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    /* --- NEW ADDITIONS TO HIDE HEADER/FOOTER --- */
    position: "fixed",    // Fixes it to the viewport
    top: 0,               // Starts at the very top
    left: 0,              // Starts at the very left
    width: "100vw",       // Full screen width
    height: "100vh",      // Full screen height
    zIndex: 9999,         // Forces it above the Header and Footer
    /* ------------------------------------------- */
    /* Background Image with 60% Black Opacity Overlay */
    backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('/fes7-2.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
  },
  logoWrapper: {
    display: "flex",           // Enables Flexbox
    justifyContent: "center",  // Centers horizontally
    alignItems: "center",      // Centers vertically
    marginBottom: "20px",      // Space between logo and text
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    width: "100%",
    maxWidth: "400px",
    textAlign: "center",
  },
  header: {
    marginBottom: "30px",
  },
  title: {
    fontSize: "36px",
    fontWeight: "bold",
    color: "#1a1a1a",
    letterSpacing: "1px",
    margin: "0 0 5px 0",
  },
  subtitle: {
    fontSize: "14px",
    color: "#666",
    margin: 0,
  },
  form: {
    textAlign: "left",
  },
  inputGroup: {
    marginBottom: "20px",
  },
  label: {
    display: "block",
    fontSize: "13px",
    fontWeight: "600",
    color: "#444",
    marginBottom: "8px",
  },
  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  },
  errorBox: {
    backgroundColor: "#fff5f5",
    color: "#c53030",
    padding: "10px",
    borderRadius: "6px",
    fontSize: "13px",
    marginBottom: "20px",
    border: "1px solid #feb2b2",
  },
  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#1a1a1a", // Professional dark theme
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background-color 0.2s",
  },
  footer: {
    marginTop: "25px",
    fontSize: "12px",
    color: "#999",
  }
};