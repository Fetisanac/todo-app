// Yeni görev ekleme formunu ve input durumunu yönetir.
import { useState } from 'react';

const TodoForm = ({ addTodo }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (inputValue.trim() === '') return;
    
    addTodo(inputValue);
    setInputValue('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input 
        type="text" 
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Yeni bir görev ekle..." 
        className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
      />
      <button 
        type="submit" 
        className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 active:scale-95 transition-all font-medium"
      >
        Ekle
      </button>
    </form>
  );
};

export default TodoForm;
