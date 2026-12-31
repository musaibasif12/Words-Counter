import { useState } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState("")

  const wordsCounter = (event) => {
    const value = event.target.value
    // console.log(value);
    setText(value)
  }

  return (
    <>
      <h1>Words Counter App</h1>

      <input type="text" onChange={wordsCounter}/>

      <p>{text.length}</p>
      <p>{text === "" ? 0 : text.trim().split(" ").length}</p>
    </>
  )
}

export default App
