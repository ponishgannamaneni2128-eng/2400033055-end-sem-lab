import React, { createContext, useContext, useState } from "react";

// ------------------- Theme Context -------------------
const ThemeContext = createContext();

const useTheme = () => useContext(ThemeContext);

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div
        style={{
          backgroundColor: theme === "light" ? "#ffffff" : "#1e1e1e",
          color: theme === "light" ? "#000" : "#fff",
          minHeight: "100vh",
          padding: "20px"
        }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

// ------------------- Theme Button -------------------
const ThemeButton = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      style={{
        padding: "10px 18px",
        background: theme === "light" ? "#000" : "#fff",
        color: theme === "light" ? "#fff" : "#000",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        marginBottom: "20px"
      }}
    >
      Switch to {theme === "light" ? "Dark" : "Light"} Mode
    </button>
  );
};

// ------------------- Dashboard -------------------
const Dashboard = () => {
  const { theme } = useTheme();

  return (
    <div
      style={{
        padding: "20px",
        borderRadius: "8px",
        background: theme === "light" ? "#f4f4f4" : "#292929"
      }}
    >
      <h2>Student Dashboard</h2>
      <p>Welcome to KL University Student Portal.</p>
    </div>
  );
};

// ------------------- App Component -------------------
export default function App() {
  return (
    <ThemeProvider>
      <ThemeButton />
      <Dashboard />
    </ThemeProvider>
  );
}
