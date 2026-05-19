import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>React Counter</h1>

        <div style={styles.counterBox}>{count}</div>

        <button
          style={{ ...styles.button, backgroundColor: "green" }}
          onClick={() => setCount(count + 1)}
        >
          Increment (+)
        </button>

        <button
          style={{ ...styles.button, backgroundColor: "red" }}
          onClick={() => setCount(count - 1)}
        >
          Decrement (-)
        </button>

        <button
          style={{ ...styles.button, backgroundColor: "blue" }}
          onClick={() => setCount(0)}
        >
          Reset
        </button>

        <p style={styles.text}>
          Simple Counter App using React <br />
          useState Hook
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "radial-gradient(circle, rgba(95,75,255,1) 0%, rgba(225,225,255,1) 100%)",
    fontFamily: "Arial",
  },

  card: {
    width: "250px",
    backgroundColor: "white",
    padding: "25px",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow: "0px 4px 15px rgba(0,0,0,0.4)",
  },

  heading: {
    color: "#4b4bff",
    marginBottom: "20px",
    fontSize:"40px"
  },

  counterBox: {
    border: "3px solid #6c63ff",
    borderRadius: "10px",
    padding: "20px",
    fontSize: "50px",
    fontWeight: "bold",
    color: "blue",
    marginBottom: "20px",
  },

  button: {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    border: "none",
    borderRadius: "8px",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0px 2px 5px rgba(0,0,0,0.3)",
  },

  text: {
    marginTop: "15px",
    fontSize: "14px",
    color: "#333",
  },
};

export default App;


