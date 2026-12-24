import { useState } from "react";

export default function PracticeCounter() {
  const [count, setCount] = useState(0);
  //const 
  

  function addOne() {
    setCount(previousCount => previousCount + 1);
  }

  function minusOne() {
    setCount(previousCount => previousCount - 1);
  }

  function resetCount() {
    setCount(0);
  }

  return (
    <div className="my-4 space-y-2">
      <p className="text-sm font-medium text-slate-200">
      Practice count: <span className="font-bold text-purple-300">{count}</span>
      </p>
      
      <button type="button" className="mr-2 rounded border border-purple-400 bg-purple-600/30 px-3 py-1 hover:bg-purple-600/50" onClick={addOne}>Add Count by 1</button>
      <button type="button" className="mr-2 rounded border border-slate-500 px-3 py-1 hover:bg-slate-700" onClick={minusOne}>Minus Count by 1</button>
      <button type="button" className="rounded border border-slate-500 px-3 py-1 hover:bg-slate-700" onClick={resetCount}>Reset Count</button>

    </div>
  );
}
