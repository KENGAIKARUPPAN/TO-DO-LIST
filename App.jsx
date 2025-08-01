import { useEffect, useState } from 'react';

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  // Load tasks
  useEffect(() => {
    fetch('http://localhost:3001/api/tasks')
      .then(res => res.json())
      .then(data => setTasks(data))
      .catch(err => console.error('Error loading tasks:', err));
  }, []);

  // Add task
  const addTask = async () => {
    if (!text.trim()) return;

    const res = await fetch('http://localhost:3001/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });

    const newTask = await res.json();
    setTasks([...tasks, newTask]);
    setText('');
  };

  // Delete task
  const deleteTask = async (id) => {
    await fetch(`http://localhost:3001/api/tasks/${id}`, { method: 'DELETE' });
    setTasks(tasks.filter(task => task._id !== id));
  };

  // Edit task
  const startEdit = (task) => {
    setEditingId(task._id);
    setEditText(task.text);
  };

  const saveEdit = async () => {
    const res = await fetch(`http://localhost:3001/api/tasks/${editingId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: editText }),
    });

    const updated = await res.json();
    setTasks(tasks.map(task => (task._id === editingId ? updated : task)));
    setEditingId(null);
    setEditText('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-blue-100 via-white to-purple-100 p-6">
      <div className="max-w-xl mx-auto bg-white shadow-2xl rounded-lg p-6">
        <h1 className="text-3xl font-bold text-center text-purple-700 mb-6">🎯 To-Do List</h1>

        <div className="flex gap-2 mb-4">
          <input
            className="flex-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Add a new task"
          />
          <button
            className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition"
            onClick={addTask}
          >
            Add
          </button>
        </div>

        <ul className="space-y-3">
          {tasks.map(task => (
            <li
              key={task._id}
              className="flex items-center justify-between bg-gray-100 p-3 rounded-lg shadow-sm"
            >
              {editingId === task._id ? (
                <>
                  <input
                    className="flex-1 mr-2 p-2 border rounded-md"
                    value={editText}
                    onChange={e => setEditText(e.target.value)}
                  />
                  <button
                    className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                    onClick={saveEdit}
                  >
                    Save
                  </button>
                </>
              ) : (
                <>
                  <span className="flex-1">{task.text}</span>
                  <div className="space-x-2">
                    <button
                      className="px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"
                      onClick={() => startEdit(task)}
                    >
                      Edit
                    </button>
                    <button
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                      onClick={() => deleteTask(task._id)}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
