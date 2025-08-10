import React from "react";
import { useDispatch } from "react-redux";
import { doneTodoAction, removeTodoAction } from "../redux/store/Todo";

export default function Todo({ id, title, done }) {
  const dispatch = useDispatch();

  const removeHandler = () => {
    dispatch(removeTodoAction(id));
  };

  const doneHandler = () => {
    dispatch(doneTodoAction(id));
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

// function mapStateToProps(state) {
//   return {
//     todos: state,
//   };
// }

// function mapDispatchTooProps(dispatch) {
//     return {
//         removeTodo: dispatch(removeTodoAction()),
//         doTodo: dispatch(doneTodoAction())
//     }
// }

// export default connect(mapStateToProps, mapDispatchTooProps)(TodoList);
