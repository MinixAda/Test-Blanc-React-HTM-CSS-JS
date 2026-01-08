import { useState } from 'react'
import { Route, Routes } from 'react-router'
import './App.css'
import { Outlet } from 'react-router-dom'
import MainLayout from './layouts/MainLayout/mainLayout'
import Destination from './pages/Destination/Destinations'
import DestinationDetail from './pages/DestinationDetail/DestinationDetail'






function App() {
  
  return (
    <MainLayout>
       <>
      <NavBar />
      <Routes>
        <Route index element={<HomePage />} />
        <Route path='Destination' element={<Destination />} />
        <Route path='DestinationDetail' element={<DestinationDetail />}>
        <Route path='NotFound' element={<NotFound />}></Route>
         



        </Route>
      </Routes>
    </>
    </MainLayout>
  )
}

export default App;

