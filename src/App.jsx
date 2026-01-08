import { useState } from 'react'
import { Route, Routes } from 'react-router'
import './App.css'
//import { Outlet } from 'react-router-dom'
import MainLayout from './layouts/MainLayout/mainLayout'
import Destinations from './pages/Destination/Destinations'
import DestinationDetail from './pages/DestinationDetail/DestinationDetail'
import Home from './pages/Home/Home'
import NotFound from './pages/NotFound/NotFound'
//import DestinationCard from './components/DestinationCard/DestinationCard'
//import DestinationFilter from './components/DestinationFilter/DestinationFilter'






function App() {

  return (
    <MainLayout>
      <>

        {/* Faire le lien entre l'url et le composant qui sert de page */}
        <Routes>

          {/* / */}
          <Route index element={<Home />} />

          {/* /destination  & /destination/42 */}
          <Route path='destinations'>
            <Route index element={<Destinations />} />
            <Route path=':id' element={<DestinationDetail />} />
          </Route>

          {/* Toutes les autres pages */}
          <Route path='*' element={<NotFound />} />

        </Routes>
      </>
    </MainLayout>
  )
}

export default App;




