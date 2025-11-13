import {Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './components/Home'
import About from './components/About'
import Research from './components/Research'
import Projects from './components/Projects'
import ContactUs from './components/Contact'
import Media from './components/Media'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/research' element={<Research />} />
        <Route path='/projects' element={<Projects />} />
        <Route path='/theTeam' element={<About />} />
        <Route path='/contactus' element={<ContactUs />} />
        <Route path='/media' element={<Media />} />
       </Routes>
    </>
  )
}

export default App
