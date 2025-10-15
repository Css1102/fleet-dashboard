import React from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Drawer from './Components/Drawer'
import { useState, useEffect } from 'react'
import Dashboard from './Components/Dashboard'
import './App.css'
function App() {
  return (
  <div className='w-full min-h-screen flex gap-0'>
  <Drawer/>
  <Dashboard/>
  </div>
  )
}

export default App
