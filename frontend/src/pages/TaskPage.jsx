import { useEffect, useState } from "react";
import TaskForm from "../components/TaskForm";
import { taskService } from "../services/taskService";

export default function TaskPage() {
  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    completed: false,
  });

  // Load tasks
  const load = async () => {
    const res = await taskService.getAll();
    setTasks(res.data.data);
  };

  useEffect(() => {
    load();
  }, []);

  // Handle Create / Update
  const onSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await taskService.update(editingId, formData);
      setEditingId(null);
    } else {
      await taskService.create(formData);
    }

    setFormData({ title: "", description: "", completed: false });
    load();
  };

  // Handle Edit Click
  const editTask = (task) => {
    setEditingId(task._id);
    setFormData({
      title: task.title,
      description: task.description,
      completed: task.completed,
    });
  };

  // Handle Delete
  const deleteTask = async (id) => {
    await taskService.remove(id);
    load();
  };

  return (
    <div style={{ padding: 20, maxWidth: 600 }}>
      <h2>Task Manager</h2>

      <TaskForm
        formData={formData}
        setFormData={setFormData}
        onSubmit={onSubmit}
      />

      <h3 style={{ marginTop: 20 }}>Tasks</h3>

      <ul style={{ marginTop: 10 }}>
        {tasks.map((t) => (
          <li key={t._id} style={{ marginBottom: 12 }}>
            <strong>{t.title}</strong> <br />
            <span>{t.description}</span> <br />
            <span>Status: {t.completed ? "Completed" : "Pending"}</span>
            <br />
            <button onClick={() => editTask(t)}>Edit</button>
            <button onClick={() => deleteTask(t._id)} style={{ marginLeft: 8 }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
