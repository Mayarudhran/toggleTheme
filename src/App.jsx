import React, { useState } from 'react'
import "./App.css"

function App() {
  const [theme,setTheme] = useState("light")

  const lightTheme = ()=>{
    console.log("Theme light");
    setTheme("light")
  }
  const darktheme =()=>{
    console.log("Dark theme");
    setTheme("dark")
  }
  return (
    <div className={`theme-container ${theme}`}>
      <div className="btn-container">
        <button id="light" className='btn' onClick={lightTheme}> Light</button>
        <button id="dark" className="btn-1" onClick={darktheme}> Dark</button>
      </div>

    </div>
  )
}

export default App