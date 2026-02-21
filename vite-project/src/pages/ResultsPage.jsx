import { useLocation, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

const ResultsPage = ({ isDark, theme, setTheme }) => {
  const { state } = useLocation()
  const navigate = useNavigate()
  const questions = state?.questions ?? []
  const answers = state?.answers ?? []

  const isCorrect = (i) => {
    const q = questions[i]
    const a = answers[i]
    if (q.type === 'multiple') {
      const correct = Array.isArray(q.answer) ? [...q.answer].sort() : [q.answer].sort()
      const given = Array.isArray(a) ? [...a].sort() : []
      return JSON.stringify(correct) === JSON.stringify(given)
    }
    return a === q.answer
  }

  const score = questions.filter((_, i) => isCorrect(i)).length

  return (
    <div style={{ minHeight: '100vh', background: isDark ? '#0a0a0a' : '#ffffff' }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');`}</style>
      <Navbar isDark={isDark} theme={theme} setTheme={setTheme} />

      <div style={{
        maxWidth: '640px',
        margin: '0 auto',
        padding: '48px 16px',
        fontFamily: "'DM Sans', sans-serif",
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
      }}>

        {/* Score card */}
        <div style={{
          background: isDark ? '#111' : '#f9f9f9',
          border: `1px solid ${isDark ? '#2e2e2e' : '#e0e0e0'}`,
          borderRadius: '16px',
          padding: '36px 32px',
          textAlign: 'center',
          boxShadow: isDark ? '0 8px 32px rgba(0,0,0,0.4)' : '0 8px 24px rgba(0,0,0,0.06)',
        }}>
          <div style={{ fontSize: '56px', fontWeight: 700, color: isDark ? '#fff' : '#111', lineHeight: 1 }}>
            {score}
            <span style={{ fontSize: '28px', color: isDark ? '#444' : '#ccc' }}>/{questions.length}</span>
          </div>
          <p style={{ fontSize: '14px', color: isDark ? '#555' : '#999', marginTop: '8px' }}>
            {score === questions.length ? '🎉 Perfect score!' : score >= questions.length / 2 ? '👍 Good job!' : '📚 Keep practicing!'}
          </p>
          <p style={{ fontSize: '13px', color: isDark ? '#444' : '#bbb', marginTop: '4px' }}>
            {Math.round((score / questions.length) * 100)}% correct
          </p>
        </div>

        {/* Question review */}
        {questions.map((q, i) => {
          const correct = isCorrect(i)
          const given = answers[i]
          const correctAnswers = Array.isArray(q.answer) ? q.answer : [q.answer]

          return (
            <div key={i} style={{
              background: isDark ? '#111' : '#f9f9f9',
              border: `1px solid ${correct ? (isDark ? '#2a4a2a' : '#c6ecc6') : (isDark ? '#4a2a2a' : '#f5c6c6')}`,
              borderRadius: '12px',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}>
              {/* Question header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                <p style={{ fontSize: '15px', fontWeight: 600, color: isDark ? '#fff' : '#111' }}>
                  {i + 1}. {q.question}
                </p>
                <span style={{
                  fontSize: '11px', fontWeight: 600,
                  padding: '3px 10px', borderRadius: '99px', whiteSpace: 'nowrap',
                  background: correct ? (isDark ? '#1a3a1a' : '#eafaea') : (isDark ? '#3a1a1a' : '#faeaea'),
                  color: correct ? (isDark ? '#5aaa5a' : '#2a7a2a') : (isDark ? '#aa5a5a' : '#aa2a2a'),
                }}>
                  {correct ? '✓ Correct' : '✗ Wrong'}
                </span>
              </div>

              {/* Options */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {q.options.map((opt, j) => {
                  const isGiven = Array.isArray(given) ? given.includes(opt) : given === opt
                  const isCorrectOpt = correctAnswers.includes(opt)

                  return (
                    <div key={j} style={{
                      padding: '10px 14px',
                      borderRadius: '8px',
                      fontSize: '13px',
                      fontFamily: "'DM Sans', sans-serif",
                      border: `1px solid ${
                        isCorrectOpt
                          ? isDark ? '#3a6a3a' : '#a3d9a3'
                          : isGiven
                          ? isDark ? '#6a3a3a' : '#f0a3a3'
                          : isDark ? '#222' : '#eee'
                      }`,
                      background: isCorrectOpt
                        ? isDark ? '#1a3a1a' : '#eafaea'
                        : isGiven
                        ? isDark ? '#3a1a1a' : '#faeaea'
                        : 'transparent',
                      color: isDark ? '#ccc' : '#333',
                      display: 'flex',
                      justifyContent: 'space-between',
                    }}>
                      <span>{opt}</span>
                      {isCorrectOpt && <span style={{ fontSize: '11px', opacity: 0.6 }}>✓ correct</span>}
                      {isGiven && !isCorrectOpt && <span style={{ fontSize: '11px', opacity: 0.6 }}>✗ your answer</span>}
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}

        {/* Retake button */}
        <button
          onClick={() => navigate('/')}
          style={{
            padding: '12px 28px',
            borderRadius: '8px',
            border: 'none',
            background: isDark ? '#fff' : '#111',
            color: isDark ? '#111' : '#fff',
            fontSize: '14px',
            fontWeight: 600,
            fontFamily: "'DM Sans', sans-serif",
            cursor: 'pointer',
            alignSelf: 'center',
            marginBottom: '32px',
          }}
        >
          ← Take another quiz
        </button>
      </div>
    </div>
  )
}

export default ResultsPage