import TodoItem from "./TodoItem";
import { useEffect, useState } from "react";

function TodoForm() {
  const saveTodos = () => {
    const oldTodos = localStorage.getItem("todos");
    return oldTodos ? JSON.parse(oldTodos) : [];
  };
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState(saveTodos);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleChange = (e) => {
    setTodo(e.target.value);
  };

  const validateInput = (value) => {
    if (!value.trim()) {
      alert("Todo cannot be empty!");
      return false;
    }
    return true;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateInput(todo)) return;

    const id = Date.now();
    const newTodo = { id: id, value: todo, isEditing: false };
    setTodos([...todos, newTodo]);
    setTodo("");
  };

  const deleteTodo = (target) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== target.id));
  };

  const startEdit = (id) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, isEditing: true } : todo))
    );
  };

  const finishEdit = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isEditing: false } : todo
      )
    );
  };

  const editTodo = (target, newText) => {
    if (!validateInput(newText)) return;

    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === target.id ? { ...todo, value: newText, isEditing: false } : todo
      )
    );
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Add Todo Here"
          value={todo}
          onChange={handleChange}
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <TodoItem
              todo={todo}
              onDelete={deleteTodo}
              onEdit={editTodo}
              onStartEdit={startEdit}
              onFinishEdit={finishEdit}
            ></TodoItem>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoForm;
