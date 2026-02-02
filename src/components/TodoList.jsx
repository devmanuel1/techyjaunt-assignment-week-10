import { useState } from "react";
import Button from "./Button";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (input.trim() === "") return;
    setTodos([...todos, input]);
    setInput("");
  };

  const enterKeyClick = (e) => {
    if (e.key === "Enter") {
      addTodo();
    }
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div className="component todo">
      <h2>Todo List</h2>

      <input type="text" value={input} placeholder="Enter a todo" className="todo-input" onChange={(e) => setInput(e.target.value)} onKeyDown={enterKeyClick} />

      <Button className="btn-add" onClick={addTodo}>
        Add
      </Button>

      <ul className="todo-list">
        {todos.map((todo, index) => (
          <li key={index}>
            <div className="todo-row">
              <span className="todo-text">{todo}</span>
              <Button className="btn-delete" onClick={() => deleteTodo(index)}>
                Delete
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
