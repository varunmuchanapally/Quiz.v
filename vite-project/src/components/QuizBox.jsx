const QuizBox = ({ isDark, questions, currentIndex, setCurrentIndex, answers, setAnswers, onSubmit, isLoading }) => {
  const question = questions[currentIndex]
  const isLast = currentIndex === questions.length - 1
  const isFirst = currentIndex === 0
  const selected = answers[currentIndex] ?? (question.type === 'multiple' ? [] : null)

  const handleSingle = (option) => {
    const updated = [...answers]
    updated[currentIndex] = option
    setAnswers(updated)
  }

  const handleMultiple = (option) => {
    const current = Array.isArray(selected) ? selected : []
    const updated = [...answers]
    updated[currentIndex] = current.includes(option)
      ? current.filter((o) => o !== option)
      : [...current, option]
    setAnswers(updated)
  }

  const isSelected = (option) => {
    if (question.type === 'multiple') return Array.isArray(selected) && selected.includes(option)
    return selected === option
  }

  const canProceed = question.type === 'multiple'
    ? Array.isArray(selected) && selected.length > 0
    : selected !== null

  return (
    <div style={{
      width: '100%',
      maxWidth: '600px',
      background: isDark ? '#111111' : '#f9f9f9',
      border: `1px solid ${isDark ? '#2e2e2e' : '#e0e0e0'}`,
      borderRadius: '16px',
      padding: '36px 32px',
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
      boxShadow: isDark ? '0 8px 32px rgba(0,0,0,0.4)' : '0 8px 24px rgba(0,0,0,0.06)',
      fontFamily: "'DM Sans', sans-serif",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>

      {/* Progress */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '12px', color: isDark ? '#555' : '#aaa', fontWeight: 500 }}>
          Question {currentIndex + 1} of {questions.length}
        </span>
        <div style={{
          height: '4px', width: '140px', borderRadius: '99px',
          background: isDark ? '#222' : '#eee', overflow: 'hidden',
        }}>
          <div style={{
            height: '100%', borderRadius: '99px',
            width: `${((currentIndex + 1) / questions.length) * 100}%`,
            background: isDark ? '#fff' : '#111',
            transition: 'width 0.3s ease',
          }} />
        </div>
      </div>

      {/* Question */}
      <div>
        <p style={{ fontSize: '17px', fontWeight: 600, color: isDark ? '#fff' : '#111', lineHeight: 1.5, marginBottom: '6px' }}>
          {question.question}
        </p>
        <p style={{ fontSize: '11px', color: isDark ? '#555' : '#aaa' }}>
          {question.type === 'multiple' ? 'Select all that apply' : 'Select one'}
        </p>
      </div>

      {/* Options */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {question.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => question.type === 'multiple' ? handleMultiple(opt) : handleSingle(opt)}
            style={{
              padding: '12px 16px',
              borderRadius: '10px',
              border: `1px solid ${isSelected(opt) ? (isDark ? '#fff' : '#111') : (isDark ? '#2e2e2e' : '#e0e0e0')}`,
              background: isSelected(opt) ? (isDark ? '#fff' : '#111') : 'transparent',
              color: isSelected(opt) ? (isDark ? '#111' : '#fff') : (isDark ? '#ccc' : '#333'),
              fontSize: '14px',
              cursor: 'pointer',
              textAlign: 'left',
              width: '100%',
              transition: 'all 0.15s',
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            {opt}
          </button>
        ))}
      </div>

      {/* Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
        <button
          disabled={isFirst}
          onClick={() => setCurrentIndex((p) => p - 1)}
          style={{
            padding: '10px 20px',
            borderRadius: '8px',
            border: `1px solid ${isDark ? '#2e2e2e' : '#e0e0e0'}`,
            background: 'transparent',
            color: isFirst ? (isDark ? '#333' : '#ccc') : (isDark ? '#ccc' : '#555'),
            fontSize: '13px',
            fontFamily: "'DM Sans', sans-serif",
            cursor: isFirst ? 'not-allowed' : 'pointer',
          }}
        >
          ← Prev
        </button>

        {isLast ? (
          <button
            disabled={!canProceed || isLoading}
            onClick={onSubmit}
            style={{
              padding: '10px 24px',
              borderRadius: '8px',
              border: 'none',
              background: isDark ? '#fff' : '#111',
              color: isDark ? '#111' : '#fff',
              fontSize: '13px',
              fontWeight: 600,
              fontFamily: "'DM Sans', sans-serif",
              cursor: canProceed && !isLoading ? 'pointer' : 'not-allowed',
              opacity: canProceed ? 1 : 0.4,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            {isLoading ? (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                  style={{ animation: 'spin 0.8s linear infinite' }}>
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                </svg>
                Submitting...
              </>
            ) : 'Submit'}
          </button>
        ) : (
          <button
            onClick={() => canProceed && setCurrentIndex((p) => p + 1)}
            style={{
              padding: '10px 20px',
              borderRadius: '8px',
              border: canProceed ? 'none' : `1px solid ${isDark ? '#2e2e2e' : '#e0e0e0'}`,
              background: canProceed ? (isDark ? '#fff' : '#111') : 'transparent',
              color: canProceed ? (isDark ? '#111' : '#fff') : (isDark ? '#555' : '#bbb'),
              fontSize: '13px',
              fontFamily: "'DM Sans', sans-serif",
              cursor: canProceed ? 'pointer' : 'not-allowed',
            }}
          >
            Next →
          </button>
        )}
      </div>
    </div>
  )
}

export default QuizBox