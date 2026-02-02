import { useState } from "react";
import Button from "./Button";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="component counter">
      <h2>Counter</h2>
      <p>Count: {count}</p>

      <Button className="btn-decrement" onClick={() => setCount(count - 1)}>
        Decrement
      </Button>

      <Button className="btn-increment" onClick={() => setCount(count + 1)}>
        Increment
      </Button>

      <Button className="btn-reset" onClick={() => setCount(0)}>
        Reset
      </Button>
    </div>
  );
}

export default Counter;
