import React from 'react'
import Banner from './pages/Banner'
import HomepageBanner from './pages/Banner/Homepagebanner'
import TrendingEvents from './pages/TrendingEvents'
import FeaturedBanner from './pages/Banner/FeaturedBanner'
import RecommendedMovies from './pages/RecommendedMovies'
import Categories from './pages/Categories'
import EventInCity from './pages/EventInCity'

const Home = () => {
  return (
   <>
    <FeaturedBanner/>
   {/* <HomepageBanner/> */}
   <TrendingEvents/>
   <Categories/>
  {/* <RecommendedMovies/> */}
  
  <EventInCity/>
   {/* <Banner/> */}
   </>
  )
}

export default Home
