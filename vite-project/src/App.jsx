import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router'
import HomePage from './pages/HomePage'
import QuizPage from './pages/QuizPage'
import ResultsPage from './pages/ResultsPage'


const App = () => {
  const [theme, setTheme] = useState('system')
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    if (theme === 'system') setIsDark(systemDark)
    else setIsDark(theme === 'dark')
  }, [theme])

  return (
    <div className={isDark ? 'dark' : ''}>
      <Routes>
        <Route path='/' element={<HomePage isDark={isDark} theme={theme} setTheme={setTheme} />} />
        <Route path="/quiz" element={<QuizPage isDark={isDark} theme={theme} setTheme={setTheme} />} />
        <Route path='/results' element={<ResultsPage isDark={isDark} theme={theme} setTheme={setTheme} />} />
      </Routes>
    </div>
  )
}

export default App


