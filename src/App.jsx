import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import AddRegister from './components/AddRegister'
import Search from './components/Search'
import Delete from '../../studentmanagement-app/src/components/Delete'
import { BrowserRouter, Route, Routes } from 'react-router'
import ViewReg from './components/viewReg'

function App() {
  const [count, setCount] = useState(0)

  return (
    <> 
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<AddRegister />}/>
      <Route path='/search' element={<Search />}/>
      <Route path='/delete' element={<Delete />}/>
        <Route path='/view' element={<ViewReg/>}/>

    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
