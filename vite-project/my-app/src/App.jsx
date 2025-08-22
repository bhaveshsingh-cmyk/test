import { useState } from 'react'
import './App.css'
import Home,{ApiKey} from './Home'

function App() {
  const [count, setCount] = useState(0)
  

  return (
    <>
      <h1>Hello React {ApiKey}{10+15}</h1>
      <Home/>

    </>
  )
}



export default App
