
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Readerpg from './pages/Readerpg'


function App() {


  return (
    <>
      <div className=' min-h-screen font-sans bg-green-300'>
       <Navbar/>
       {/* <Home/> */}

<div className='p-6'>
<Routes>
<Route path='/' element={<Home/>}/>
<Route path='/about' element={<About/>}/>
<Route path='/contact' element={<Contact/>}/>
<Route  path='/reader/:id' element={<Readerpg/>} />

</Routes>


</div>


      </div>

    </>
  )
}

export default App
