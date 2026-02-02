import { useEffect } from "react";
import Counter from "./components/Counter";
import DataFetcher from "./components/DataFetcher";
import TodoList from "./components/TodoList";

function App() {
  useEffect(() => {
    document.title = "TechyJaunt Week 10 Assignment";
  }, []);

  return (
    <div>
      <h1>TechyJaunt Week 10 Assignment</h1>

      <Counter />
      <TodoList />
      <DataFetcher />
    </div>
  );
}

export default App;
