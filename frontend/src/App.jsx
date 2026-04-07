import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import ModeToggle from "./Components/ModeToggle";

function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="min-h-screen px-6 py-8 text-secondary transition-colors duration-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-10">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-secondary">
              Vite + React
            </h1>
          </div>
          <ModeToggle />
        </header>
      </div>
    </main>
  );
}

export default App;
