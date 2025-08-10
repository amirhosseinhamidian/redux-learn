// import { createAction, createReducer } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
  name: "Todos",
  initialState: [],
  reducers: {
    addTodo: (todos, action) => {
      todos.push(action.payload);
    },
    removeTodo: (todos, action) => {
      return todos.filter((todo) => todo.id !== action.payload.id);
    },
    doTodo: (todos, action) => {
      const todo = todos.find((t) => t.id === action.payload.id);
      if (todo) todo.done = !todo.done;
    },
  },
});

export const { addTodo, removeTodo, doTodo } = slice.actions;
export default slice.reducer;

// export const addTodo = createAction("ADD_TODO");
// export const removeTodo = createAction("REMOVE_TODO");
// export const doTodo = createAction("DO_TODO");

// const reducer = createReducer([], (builder) => {
//   builder
//     .addCase(addTodo, (state, action) => {
//       state.push(action.payload); // immer
//     })
//     .addCase(removeTodo, (state, action) => {
//       // می‌تونی برگردونی:
//       return state.filter((todo) => todo.id !== action.payload.id);
//       // یا به صورت mutating بنویسی:
//       // const idx = state.findIndex(t => t.id === action.payload.id);
//       // if (idx !== -1) state.splice(idx, 1);
//     })
//     .addCase(doTodo, (state, action) => {
//       const todo = state.find((t) => t.id === action.payload.id);
//       if (todo) todo.done = !todo.done;
//     });
// });

// export default reducer;
