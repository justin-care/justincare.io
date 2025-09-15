import { useState,useEffect } from 'react'
import Header from './Header'
import MainContent from './MainContent'
import Footer from './Footer'
import { use } from 'react';

function App() {
  const localDarkMode = JSON.parse(localStorage.getItem('darkMode')) || false
  const [darkMode, setDarkMode] = useState(localDarkMode);
  useEffect(() => {
    if(localDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  },[])

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b1220] via-[#0b1628] to-[#0e1a2f] text-slate-100">
      <Header />
      <MainContent/>
      <Footer />
    </div>
  )
}

export default App
