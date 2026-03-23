import React,{useState} from 'react';

function App() {
  const [theme,setTheme]=useState("light");
  const toggleTheme=()=>{
    setTheme(theme ==="light" ? "Dark" :"light")
  }
  const containerStyle={
    minHeight:"100vh",
    padding:"20px",
    backgroundColor:theme ==="light" ? "black" :"white",
    color:theme === "light" ? "white" :"black"
  }
  return (
    <div style={containerStyle}>
      
      <h1>Theme Toggle Example</h1>
      <p>Click Button to Switch Mode</p>
      <button onClick={toggleTheme}>Switch to {theme === "light" ? "Light" :"Dark"} Mode
      </button>
      <div style={{marginTop:"20px"}}></div>
      <p>Text Theme Change According to the Selected Theme.</p>
    </div>
  )
}

export default App