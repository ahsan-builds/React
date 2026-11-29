import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <section>
      <h2>Counter</h2>
      <p aria-live="polite">{count}</p>
      <button onClick={() => setCount(value => value - 1)}>Decrease</button>
      <button onClick={() => setCount(0)}>Reset</button>
      <button onClick={() => setCount(value => value + 1)}>Increase</button>
    </section>
  );
}
