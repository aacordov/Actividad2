import React, { useState, useEffect } from 'react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Cargar tareas al iniciar
  useEffect(() => {
    fetchTodos();
  }, []);

  // Obtener todas las tareas
  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_URL}/api/todos`);
      
      if (!response.ok) {
        throw new Error('Error al cargar las tareas');
      }
      
      const data = await response.json();
      setTodos(data);
    } catch (err) {
      console.error('Error:', err);
      setError('No se pudo conectar con el servidor. Verifica que todos los contenedores estén corriendo.');
    } finally {
      setLoading(false);
    }
  };

  // Agregar nueva tarea
  const addTodo = async (e) => {
    e.preventDefault();
    
    if (!newTodo.trim()) {
      return;
    }

    try {
      setError(null);
      const response = await fetch(`${API_URL}/api/todos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title: newTodo }),
      });

      if (!response.ok) {
        throw new Error('Error al crear la tarea');
      }

      const data = await response.json();
      setTodos([data, ...todos]);
      setNewTodo('');
    } catch (err) {
      console.error('Error:', err);
      setError('Error al agregar la tarea');
    }
  };

  // Alternar estado completado
  const toggleTodo = async (id, completed) => {
    try {
      setError(null);
      const response = await fetch(`${API_URL}/api/todos/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ completed: !completed }),
      });

      if (!response.ok) {
        throw new Error('Error al actualizar la tarea');
      }

      const data = await response.json();
      setTodos(todos.map(todo => (todo.id === id ? data : todo)));
    } catch (err) {
      console.error('Error:', err);
      setError('Error al actualizar la tarea');
    }
  };

  // Eliminar tarea
  const deleteTodo = async (id) => {
    try {
      setError(null);
      const response = await fetch(`${API_URL}/api/todos/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Error al eliminar la tarea');
      }

      setTodos(todos.filter(todo => todo.id !== id));
    } catch (err) {
      console.error('Error:', err);
      setError('Error al eliminar la tarea');
    }
  };

  // Estadísticas
  const totalTodos = todos.length;
  const completedTodos = todos.filter(todo => todo.completed).length;
  const pendingTodos = totalTodos - completedTodos;

  if (loading) {
    return (
      <div className="app-container">
        <div className="loading">
          <p>🔄 Cargando aplicación...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="app-header">
        <h1>📝 Todo App</h1>
        <p>Aplicación con Docke para la universidad UNIR materia Contenedores</p>
        <span className="docker-badge">🐳 React + Node.js + PostgreSQL realizado por Allan Cordova</span>
      </div>

      {error && (
        <div className="error-message">
          ⚠️ {error}
        </div>
      )}

      <form onSubmit={addTodo} className="input-section">
        <input
          type="text"
          placeholder="¿Qué necesitas hacer hoy?"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
        />
        <button type="submit" className="btn-add" disabled={!newTodo.trim()}>
          Agregar
        </button>
      </form>

      {todos.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">✨</div>
          <p>No hay tareas pendientes</p>
          <p>¡Comienza agregando una nueva tarea!</p>
        </div>
      ) : (
        <ul className="todos-list">
          {todos.map((todo) => (
            <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <input
                type="checkbox"
                className="todo-checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id, todo.completed)}
              />
              <span className="todo-text">{todo.title}</span>
              <button
                className="btn-delete"
                onClick={() => deleteTodo(todo.id)}
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}

      {todos.length > 0 && (
        <div className="status-bar">
          <strong>{totalTodos}</strong> tareas totales | 
          <strong> {completedTodos}</strong> completadas | 
          <strong> {pendingTodos}</strong> pendientes
        </div>
      )}
    </div>
  );
}

export default App;
