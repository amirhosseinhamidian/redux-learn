// Action Types

const addTodo = "ADD_TODO";
const removeTodo = "REMOVE_TODO";
const doTodo = "DO_TODO";

// Reducer
export default function reducer(state = [], action) {
  switch (action.type) {
    case addTodo: {
      return [...state, action.payload];
    }
    case removeTodo: {
      return state.filter((todo) => todo.id !== action.payload.id);
    }
    case doTodo: {
      return state.map((todo) =>
        todo.id === action.payload.id ? { ...todo, done: !todo.done } : todo
      );
    }
    default: {
      return state;
    }
  }
}

// Action Creators
export const addTodoAction = (title) => ({
  type: addTodo,
  payload: {
    id: crypto.randomUUID(),
    title,
    done: false,
  },
});

export const removeTodoAction = (id) => ({
  type: removeTodo,
  payload: { id },
});

export const doneTodoAction = (id) => ({
  type: doTodo,
  payload: { id },
});
