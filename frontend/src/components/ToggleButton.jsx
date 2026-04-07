import { useId } from 'react'
import './ToggleButton.css'

function ToggleButton({ isOn, onToggle, label = 'Toggle' }) {
  const labelId = useId()
  return (
    <div className="toggle-container">
      <span id={labelId} className="toggle-label">{label}</span>
      <button
        className={`toggle-button ${isOn ? 'toggle-on' : 'toggle-off'}`}
        onClick={onToggle}
        role="switch"
        aria-checked={isOn}
        aria-labelledby={labelId}
      >
        <span className="toggle-thumb" />
      </button>
    </div>
  )
}

export default ToggleButton
