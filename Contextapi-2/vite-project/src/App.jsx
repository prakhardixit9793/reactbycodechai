import React, { useEffect, useState } from 'react'
import './App.css'
import { ThemeProvider } from './contexts/theme.js'
import ThemeBtn from './components/ThemeBtn'
import Card from './components/Card'

function App() {
  const [themeMode, setThemeMode] = useState("light")

  const lightTheme = () => setThemeMode("light")
  const darkTheme = () => setThemeMode("dark")  //  your function name was wrong

  // Apply theme to <html> tag
  useEffect(() => {
    const html = document.querySelector("html")
    html.classList.remove("light", "dark")
    html.classList.add(themeMode)
  }, [themeMode])

  return (
    <ThemeProvider value={{ themeMode, lightTheme, darkTheme }}>
      <div className='flex flex-wrap min-h-screen items-center'>
        
        <div className='w-full max-w-sm mx-auto flex justify-end mb-4'>
          <ThemeBtn />
        </div>

        <div className='w-full max-w-sm mx-auto'>
          <Card />
        </div>

      </div>
    </ThemeProvider>
  )
}

export default App
