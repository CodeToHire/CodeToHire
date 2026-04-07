import React, { useState } from 'react';
import './App.css';

function App() {
  const [isToggled, setIsToggled] = useState(false);

  const handleToggle = () => {
    setIsToggled(!isToggled);
  };

  return (
    <div className="App">
      <button onClick={handleToggle}>
        {isToggled ? 'Turn Off' : 'Turn On'}
      </button>
      {isToggled && <h1>Welcome to the Toggled Page</h1>}
    </div>
  );
}

export default App;
