import React from 'react';

const TodoList = ({ todos, deleteTodo, updateTodo }) => {
  if (todos.length === 0) {
    return (
      <div className="text-center text-slate-400 text-sm mt-4">
        Henüz bir görev eklenmedi. Hadi ilk görevini oluştur!
      </div>
    );
  }

  // Düzenle butonuna basıldığında çalışacak fonksiyon
  const handleEdit = (id, currentText) => {
    const newText = window.prompt("Görevi düzenle:", currentText);
    // Kullanıcı vazgeçmediyse (cancel demediyse) ve boş bırakmadıysa güncelle
    if (newText !== null && newText.trim() !== "") {
      updateTodo(id, newText);
    }
  };

  return (
    <ul className="flex flex-col gap-3 mt-4">
      {todos.map((todo) => (
        <li 
          key={todo.id} 
          className="flex items-center justify-between bg-slate-50 p-3 rounded-lg border border-slate-200 hover:shadow-sm transition-all"
        >
          <span className="text-slate-700 font-medium">
            {todo.text}
          </span>
          
          <div className="flex gap-3">
            {/* Düzenle Butonu */}
            <button 
              onClick={() => handleEdit(todo.id, todo.text)}
              className="text-sm font-semibold text-blue-500 hover:text-blue-700 transition-colors"
            >
              Düzenle
            </button>
            
            {/* Sil Butonu */}
            <button 
              onClick={() => deleteTodo(todo.id)}
              className="text-sm font-semibold text-red-500 hover:text-red-700 transition-colors"
            >
              Sil
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default TodoList;