
import React, { useState } from "react";
 import { useSelector, useDispatch } from "react-redux";
import { addTodo,deleteTodo } from "./RTKTodoSlice";

function RTKtodo() {
  const [text, setText] = useState("");
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text.trim() !== "") {
      dispatch(addTodo(text));
      setText("");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Todo App using ReduxToolKit</h1>

      <input  type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter todo..."/>{'' }
      <button onClick={handleAdd}>Add Todo</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id} style={{ marginBottom: "10px" }}>
            <span>
              {todo.text}
            </span>
            <button onClick={() => dispatch(deleteTodo(todo.id))}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RTKtodo;
