import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [toggleState, setToggleState] = useState(false)

  return (
    <>
      {/* Toggle Button at Top of Page */}
      <div style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: 1000
      }}>
        <label style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '10px 20px',
          background: toggleState ? '#4CAF50' : '#f0f0f0',
          borderRadius: '25px',
          cursor: 'pointer',
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          transition: 'all 0.3s ease',
          fontSize: '14px',
          fontWeight: '500'
        }}>
          <span style={{ color: toggleState ? '#fff' : '#333' }}>
            {toggleState ? 'ON' : 'OFF'}
          </span>
          <div style={{
            position: 'relative',
            width: '50px',
            height: '28px',
            background: toggleState ? '#45a049' : '#ccc',
            borderRadius: '28px',
            transition: 'background 0.3s ease'
          }}>
            <div style={{
              position: 'absolute',
              top: '4px',
              left: toggleState ? '26px' : '4px',
              width: '20px',
              height: '20px',
              background: '#fff',
              borderRadius: '50%',
              transition: 'left 0.3s ease',
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
            }} />
          </div>
          <input
            type="checkbox"
            checked={toggleState}
            onChange={(e) => setToggleState(e.target.checked)}
            style={{ display: 'none' }}
          />
        </label>
      </div>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
