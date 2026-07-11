import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import AddRegister from './components/AddRegister'
import Search from './components/Search'
import Delete from '../../studentmanagement-app/src/components/Delete'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <AddRegister/>
    <Search/>
    <Delete/> 
    </>
  )
}

export default App
