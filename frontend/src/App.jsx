import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  return (
    <>
      <div className="toggle-container" style={{ margin: '20px' }}>
        <button 
          onClick={() => setIsVisible(!isVisible)}
          style={{ padding: '10px 20px', cursor: 'pointer', borderRadius: '8px', border: '1px solid #646cff' }}
        >
          {isVisible ? 'Hide UI' : 'Show UI'}
        </button>
      </div>

      {isVisible && (
        <div className="main-ui">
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
        </div>
      )}
    </>
  )
}

export default App
