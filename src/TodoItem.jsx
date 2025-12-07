import { useState } from "react";

function TodoItem({ todo, onDelete, onEdit, onStartEdit, onFinishEdit }) {
  const [tempValue, setTempValue] = useState(todo.value);
  return (
    <div>
      {todo.isEditing ? (
        <form onSubmit={(e) => e.preventDefault()}>
          <input
            onChange={(e) => setTempValue(e.target.value)}
            value={tempValue}
          ></input>
          <div>
            <button type="submit" onClick={(e) => onEdit(todo, tempValue)}>
              edit
            </button>
            <button type="button" onClick={() => onFinishEdit(todo.id)}>
              cancel
            </button>
          </div>
        </form>
      ) : (
        <div>
          <div>{todo.value}</div>
          <div>
            <button type="button" onClick={() => onStartEdit(todo.id)}>
              edit
            </button>
            <button type="button" onClick={() => onDelete(todo)}>
              delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TodoItem;
