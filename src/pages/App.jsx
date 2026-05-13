import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-row h-screen w-screen bg-blue-200">
      <h1 className="text-6xl flex flex-row items-center justify-center w-screen">
        Hello world
      </h1>
    </div>
  );
}

export default App;
