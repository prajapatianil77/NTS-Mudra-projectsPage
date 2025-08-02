import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import Explore from './components/Explore/Explore'
import Cards from './components/Cards/Cards'
import Footer from './components/Footer/Footer'
import Navbar from './components/Navbar/Navbar'

const App = () => {
  return (
    <div className='app'>
      <Navbar/>
      <Explore/>
      <Cards/>
      <Footer/>
    </div>
  )
}

export default App