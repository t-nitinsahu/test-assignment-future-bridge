import React, { useState } from 'react';
import './style.css';

export default function App() {
  let [count, setCount] = useState(1);
  return (
    <div>
      <h1>{count}</h1>
      <p>Start editing to see some magic happen :)</p>
      <button onClick={() => setCount(count + 1)}> Add count</button>
      <button onClick={() => setCount(count - 1)}> Remove count</button>
    </div>
  );
}
