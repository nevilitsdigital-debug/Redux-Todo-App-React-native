import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  todos: [],
};

const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todos.push(action.payload);
    },
    deleteTodo: (state, action) => {
      state.todos = state.todos.filter(todo => todo.id !== action.payload);
    },
    updateTodo: (state, action) => {
      const index = state.todos.findIndex(todo => todo.id === action.payload.id);
      if (index !== -1) {
        state.todos[index] = { ...state.todos[index], task: action.payload.task };
      }
    },
    completeTodo: (state, action) => {
      console.log("Action payload:", action.payload); // Check payload
      const index = state.todos.findIndex(todo => todo.id === action.payload);
      console.log("Index found:", index); // Log the index
      if (index !== -1) {
        state.todos[index] = { ...state.todos[index], completed: !state.todos[index].completed };
      }
    },
    setTodos: (state, action) => {
      state.todos = action.payload;
    },
  },
});

export const { addTodo, deleteTodo, updateTodo, completeTodo, setTodos } = todoSlice.actions;

export default todoSlice.reducer;
