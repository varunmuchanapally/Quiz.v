import Navbar from '../components/Navbar'
import UploadBox from '../components/UploadBox'

const HomePage = ({ isDark, theme, setTheme }) => {
  return (
    <div style={{ minHeight: '100vh', background: isDark ? '#0a0a0a' : '#ffffff' }}>
      <Navbar isDark={isDark} theme={theme} setTheme={setTheme} />
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 56px)',
      }}>
        <UploadBox isDark={isDark} />
      </div>
    </div>
  )
}

export default HomePage