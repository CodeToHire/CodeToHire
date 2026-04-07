// frontend/src/App.js

import React, { useState } from 'react';
import './App.css';

function App() {
  const [isToggled, setIsToggled] = useState(false);

  const handleToggle = () => {
    setIsToggled(!isToggled);
  };

  return (
    <div className="App">
      <button className="toggle-button" onClick={handleToggle}>
        {isToggled ? 'Turn Off' : 'Turn On'}
      </button>
      <div className={`content ${isToggled ? 'active' : 'inactive'}`}>
        <h1>{isToggled ? 'Content is visible' : 'Content is hidden'}</h1>
      </div>
    </div>
  );
}

export default App;