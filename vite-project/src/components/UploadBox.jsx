import { useState } from 'react'
import { useNavigate } from 'react-router'

const UploadBox = ({ isDark }) => {
  const [file, setFile] = useState(null)
  const [dragOver, setDragOver] = useState(false)
  const [numQuestions, setNumQuestions] = useState(10)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    if (e.dataTransfer.files[0]) setFile(e.dataTransfer.files[0])
  }

  const handleFileChange = (e) => {
    if (e.target.files[0]) setFile(e.target.files[0])
  }

  const handleGenerate = async () => {
    if (!file) return
    setIsLoading(true)
    setError(null)
    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('num_questions', numQuestions)

      const res = await fetch(`${import.meta.env.VITE_API_URL}/upload`, {
        method: 'POST',
        body: formData,
      })

      if (!res.ok) throw new Error('Failed to generate questions')
      const questions = await res.json()
      navigate('/quiz', { state: { questions } })
    } catch (err) {
      setError('Something went wrong. Make sure the backend is running.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      style={{
        width: '100%',
        maxWidth: '480px',
        background: isDark ? '#111111' : '#f9f9f9',
        border: `2px dashed ${dragOver ? '#888' : isDark ? '#2e2e2e' : '#e0e0e0'}`,
        borderRadius: '16px',
        padding: '48px 32px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px',
        boxShadow: isDark ? '0 8px 32px rgba(0,0,0,0.4)' : '0 8px 24px rgba(0,0,0,0.06)',
        fontFamily: "'DM Sans', sans-serif",
        transition: 'border-color 0.2s',
      }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');`}</style>

      {/* Icon */}
      <div style={{
        width: '56px', height: '56px', borderRadius: '12px',
        background: isDark ? '#1a1a1a' : '#fff',
        border: `1px solid ${isDark ? '#2e2e2e' : '#e0e0e0'}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
          fill="none" stroke={isDark ? '#888' : '#555'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="17 8 12 3 7 8"/>
          <line x1="12" y1="3" x2="12" y2="15"/>
        </svg>
      </div>

      {/* Text */}
      <div style={{ textAlign: 'center' }}>
        <p style={{ fontSize: '16px', fontWeight: 600, color: isDark ? '#fff' : '#111', marginBottom: '6px' }}>
          Upload your file
        </p>
        <p style={{ fontSize: '13px', color: isDark ? '#555' : '#999' }}>
          Drag & drop or click to browse
        </p>
      </div>

      {/* File name */}
      {file && (
        <p style={{ fontSize: '13px', color: isDark ? '#888' : '#666' }}>📄 {file.name}</p>
      )}

      {/* Browse button */}
      <label style={{
        padding: '10px 24px', borderRadius: '8px',
        background: isDark ? '#1a1a1a' : '#fff',
        border: `1px solid ${isDark ? '#2e2e2e' : '#e0e0e0'}`,
        color: isDark ? '#ccc' : '#333',
        fontSize: '13px', fontWeight: 500,
        fontFamily: "'DM Sans', sans-serif",
        cursor: 'pointer', transition: 'opacity 0.15s',
      }}>
        Browse File
        <input type="file" hidden onChange={handleFileChange} />
      </label>

      {/* Divider */}
      <div style={{ width: '100%', height: '1px', background: isDark ? '#1e1e1e' : '#efefef' }} />

      {/* Number of questions */}
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <label style={{ fontSize: '12px', color: isDark ? '#555' : '#999', fontWeight: 500 }}>
          NUMBER OF QUESTIONS
        </label>
        <select
          value={numQuestions}
          onChange={(e) => setNumQuestions(Number(e.target.value))}
          style={{
            background: isDark ? '#111' : '#f9f9f9',
            border: `1px solid ${isDark ? '#2e2e2e' : '#e0e0e0'}`,
            color: isDark ? '#ccc' : '#333',
            borderRadius: '8px',
            padding: '9px 12px',
            fontSize: '13px',
            fontFamily: "'DM Sans', sans-serif",
            cursor: 'pointer',
            outline: 'none',
            width: '100%',
          }}
        >
          {[5, 10, 15, 20, 25, 30].map((n) => (
            <option key={n} value={n}>{n} questions</option>
          ))}
        </select>
      </div>

      {/* Error */}
      {error && (
        <p style={{ fontSize: '12px', color: isDark ? '#aa5a5a' : '#cc3333', textAlign: 'center' }}>
          {error}
        </p>
      )}

      {/* Generate button */}
      <button
        onClick={handleGenerate}
        disabled={!file || isLoading}
        style={{
          width: '100%', padding: '12px',
          borderRadius: '8px', border: 'none',
          background: isDark ? '#fff' : '#111',
          color: isDark ? '#111' : '#fff',
          fontSize: '14px', fontWeight: 600,
          fontFamily: "'DM Sans', sans-serif",
          cursor: file && !isLoading ? 'pointer' : 'not-allowed',
          opacity: file && !isLoading ? 1 : 0.4,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
          transition: 'opacity 0.15s',
        }}
      >
        {isLoading ? (
          <>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
              style={{ animation: 'spin 0.8s linear infinite' }}>
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
            </svg>
            Generating...
            <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
          </>
        ) : 'Generate Quiz →'}
      </button>
    </div>
  )
}

export default UploadBox