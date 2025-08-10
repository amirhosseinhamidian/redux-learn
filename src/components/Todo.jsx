import React from "react";
import { useDispatch } from "react-redux";
import { doTodo, removeTodo } from "../redux/store/Todo";

export default function Todo({ id, title, done }) {
  const dispatch = useDispatch();

  const removeHandler = () => {
    dispatch(removeTodo({ id }));
  };

  const doneHandler = () => {
    dispatch(doTodo({ id }));
  };

  return (
    <div className={`todo ${done && "completed"}`}>
      <li className="todo-item">{title}</li>
      <button className="complete-btn" onClick={doneHandler}>
        <i className="fas fa-check"></i>
      </button>
      <button className="trash-btn" onClick={removeHandler}>
        <i className="fas fa-trash"></i>
      </button>
    </div>
  );
}
