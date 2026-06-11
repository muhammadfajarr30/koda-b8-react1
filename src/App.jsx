import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  function handleDecrease() {
    if ((count > 0)) {
      setCount(count - 1);
    }
  }

  function handleIncrease() {
    if (count < 10) {
      setCount(count + 1);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-green-100">
      <div className="flex items-center gap-4 rounded-xl bg-white p-6 shadow-md">
        <button
          onClick={handleDecrease}
          className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-300 text-2xl font-bold text-white ">
          -
        </button>

        <span className="min-w-16 text-center text-3xl font-bold">{count}</span>

        <button
          onClick={handleIncrease}
          className="flex h-12 w-12 items-center justify-center rounded-lg bg-sky-500 text-2xl font-bold text-white">
          +
        </button>
      </div>
    </div>
  );
}

export default App;
