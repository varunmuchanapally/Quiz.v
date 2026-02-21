import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router'
import Navbar from '../components/Navbar'
import QuizBox from '../components/QuizBox'

const QuizPage = ({ isDark, theme, setTheme }) => {
  const navigate = useNavigate()
  const { state } = useLocation()
  const questions = state?.questions ?? []
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState(Array(questions.length).fill(null))
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async () => {
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 1000))
    setIsLoading(false)
    navigate('/results', { state: { questions, answers } })
  }

  return (
    <div style={{ minHeight: '100vh', background: isDark ? '#0a0a0a' : '#ffffff' }}>
      <Navbar isDark={isDark} theme={theme} setTheme={setTheme} />
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 56px)',
        padding: '32px 16px',
      }}>
        <QuizBox
          isDark={isDark}
          questions={questions}
          currentIndex={currentIndex}
          setCurrentIndex={setCurrentIndex}
          answers={answers}
          setAnswers={setAnswers}
          onSubmit={handleSubmit}
          isLoading={isLoading}
        />
      </div>
    </div>
  )
}

export default QuizPage