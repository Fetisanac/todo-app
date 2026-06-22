import React, { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      return JSON.parse(savedTodos);
    } else {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (taskText) => {
    const newTodo = {
      id: Date.now(),
      text: taskText,
      isCompleted: false
    };
    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (id) => {
    const filteredTodos = todos.filter(todo => todo.id !== id);
    setTodos(filteredTodos);
  };

  
  const updateTodo = (id, newText) => {
    const updatedTodos = todos.map(todo => {
      if (todo.id === id) {
        return { ...todo, text: newText }; 
      }
      return todo; 
    });
    setTodos(updatedTodos);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center py-10">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-slate-800 mb-6">
          Görev Yöneticisi 
        </h1>
        
        <TodoForm addTodo={addTodo} />
        
       
        <TodoList 
          todos={todos} 
          deleteTodo={deleteTodo} 
          updateTodo={updateTodo} 
        />
        
      </div>
    </div>
  );
}

export default App;