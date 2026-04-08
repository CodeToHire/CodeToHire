import { useState } from 'react'
import './App.css'

function App() {
  const [isToggled, setIsToggled] = useState(false)

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* --- BOUNTY: TOGGLE UI START --- */}
      <nav style={{ 
        width: '100%', 
        padding: '1rem', 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        gap: '15px',
        background: '#ffffff',
        borderBottom: '1px solid #eaeaea',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        <span style={{ 
          fontSize: '0.9rem', 
          fontWeight: '600', 
          color: '#333',
          fontFamily: 'system-ui, -apple-system, sans-serif' 
        }}>
          {isToggled ? 'ON' : 'OFF'} MODE
        </span>
        
        <div 
          onClick={() => setIsToggled(!isToggled)}
          style={{
            width: '50px',
            height: '26px',
            backgroundColor: isToggled ? '#4CAF50' : '#ccc',
            borderRadius: '25px',
            position: 'relative',
            cursor: 'pointer',
            transition: 'all 0.3s ease-in-out'
          }}
        >
          <div style={{
            width: '20px',
            height: '20px',
            backgroundColor: 'white',
            borderRadius: '50%',
            position: 'absolute',
            top: '3px',
            left: isToggled ? '27px' : '3px',
            transition: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
            boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
          }} />
        </div>
      </nav>
      {/* --- if ts doesnt work then idk --- */}

      <main style={{ flex: 1, padding: '2rem', textAlign: 'center' }}>
        <h1>CodeToHire Platform</h1>
        <p>The toggle above is now functional and responsive.</p>
        <div className="card">
          <p>Current State: <strong>{isToggled ? 'Active' : 'Inactive'}</strong></p>
        </div>
      </main>
    </div>
  )
}

export default App