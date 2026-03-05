import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from './components/pages/Login'
import Signup from './components/pages/Signup'
import Header from './components/Header'
import Home from './components/Home'
import Footer from './components/Footer'
import UpcomingEvents from './components/pages/UpcomingEvents'
import Offer from './components/pages/Offer'
import EventDetails from './components/pages/EventDetails'

const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/upcomingEvents" element={<UpcomingEvents/>} />
        <Route path="/offer" element={<Offer/>} />
        <Route path="/eventDetails/:id" element={<EventDetails/>} />
      </Routes>
      <Footer/>
    </>
  )
}

export default App
