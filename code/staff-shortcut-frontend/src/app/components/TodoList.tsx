"use client";

import { useState } from "react";
import { Trash2, Edit2, Check } from "lucide-react";

type Task = {
  id: number;
  text: string;
  done: boolean;
  createdAt: Date;
  dueDate?: string; // optional due date string (YYYY-MM-DD)
};

export default function TodoList() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: "Meeting with doctor", done: false, createdAt: new Date(), dueDate: "2025-09-05" },
    { id: 2, text: "Submit finance report", done: true, createdAt: new Date() },
    { id: 3, text: "Prepare clinical presentation", done: false, createdAt: new Date(), dueDate: "2025-09-07" },
  ]);

  const [newTaskText, setNewTaskText] = useState("");
  const [newTaskDue, setNewTaskDue] = useState("");

  const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
  const [editingText, setEditingText] = useState("");

  // Add new task
  const addTask = () => {
    if (!newTaskText.trim()) return;
    const nextId = tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
    const newTask: Task = {
      id: nextId,
      text: newTaskText,
      done: false,
      createdAt: new Date(),
      dueDate: newTaskDue || undefined,
    };
    setTasks([...tasks, newTask]);
    setNewTaskText("");
    setNewTaskDue("");
  };

  // Toggle done
  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  // Delete task
  const deleteTask = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // Start editing
  const startEditing = (task: Task) => {
    setEditingTaskId(task.id);
    setEditingText(task.text);
  };

  // Save edited task
  const saveEdit = (id: number) => {
    setTasks(tasks.map(t => (t.id === id ? { ...t, text: editingText } : t)));
    setEditingTaskId(null);
    setEditingText("");
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-lg mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4 border-b-2 border-blue-500 inline-block">Interactive To-Do List</h2>

      {/* Add new task */}
        <div className="flex flex-row gap-2 mb-6 items-center">
        <input
            type="text"
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            placeholder="Task description"
            className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
            type="date"
            value={newTaskDue}
            onChange={(e) => setNewTaskDue(e.target.value)}
            className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
            onClick={addTask}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
        >
            Add Task
        </button>
        </div>

      {/* Task list */}
      <ul className="space-y-3">
        {tasks.map(task => (
          <li
            key={task.id}
            className="flex flex-col md:flex-row items-start md:items-center justify-between gap-2 p-2 border rounded-lg hover:bg-gray-50 transition"
          >
            <div className="flex items-center gap-2 w-full">
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
                className="w-4 h-4"
              />

              {/* Task text or edit input */}
              {editingTaskId === task.id ? (
                <input
                  type="text"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  className="border rounded px-2 py-1 flex-1"
                />
              ) : (
                <span className={`${task.done ? "line-through text-gray-400" : ""} flex-1`}>
                  {task.text}
                </span>
              )}
            </div>

            {/* Dates */}
            <div className="text-xs text-gray-500 flex flex-col md:flex-row gap-2 md:gap-4 mt-1 md:mt-0">
              <span>Created: {task.createdAt.toLocaleDateString()}</span>
              {task.dueDate && <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>}
            </div>

            {/* Actions */}
            <div className="flex gap-2 mt-1 md:mt-0">
              {editingTaskId === task.id ? (
                <button
                  onClick={() => saveEdit(task.id)}
                  className="text-green-500 hover:text-green-700 transition"
                  title="Save"
                >
                  <Check size={18} />
                </button>
              ) : (
                <button
                  onClick={() => startEditing(task)}
                  className="text-blue-500 hover:text-blue-700 transition"
                  title="Edit"
                >
                  <Edit2 size={18} />
                </button>
              )}

              <button
                onClick={() => deleteTask(task.id)}
                className="text-red-500 hover:text-red-700 transition"
                title="Delete"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
