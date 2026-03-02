

import React from "react";
import { TodoProvider } from "./contexts/TodoContext";
import { FilterProvider } from "./contexts/FilterContext";
import { ThemeProvider, ThemeContext } from "./contexts/ThemeContext";
import TodoInput from "./components/TodoInput";
import './App.css';
import TodoList from "./components/TodoList";
import FilterButtons from "./components/FilterButtons";
import ThemeToggleButton from "./components/ThemeToggleButton";

function AppContent() {
  const { theme } = React.useContext(ThemeContext);

  return (
    <div className={`app ${theme}`}>
      <h1>Context Todo App</h1>
      <ThemeToggleButton />
      <TodoInput />
      <FilterButtons />
      <TodoList />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <TodoProvider>
        <FilterProvider>
          <AppContent />
        </FilterProvider>
      </TodoProvider>
    </ThemeProvider>
  );
}