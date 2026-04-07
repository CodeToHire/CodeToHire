import { useState } from 'react'
import './ToggleButton.css'

function ToggleButton() {
  const [isOn, setIsOn] = useState(false)

  return (
    <div className="toggle-container">
      <span className="toggle-label">{isOn ? 'ON' : 'OFF'}</span>
      <button
        className={`toggle-btn ${isOn ? 'toggle-btn--on' : 'toggle-btn--off'}`}
        onClick={() => setIsOn((prev) => !prev)}
        aria-pressed={isOn}
        aria-label="Toggle"
      >
        <span className="toggle-thumb" />
      </button>
    </div>
  )
}

export default ToggleButton