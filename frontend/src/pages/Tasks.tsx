import { useEffect, useState } from "react";
import api from "../api";
import TaskItem from "../components/TaskItem";
import { useNavigate } from "react-router-dom";

interface Task {
  id: string;
  title: string;
  description: string;
  status: string;
  createdAt: string;
  completedAt?: string;
}

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const fetchTasks = async () => {
    const res = await api.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post("/tasks", { title, description });
    setTitle("");
    setDescription("");
    fetchTasks();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow p-4">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">Minhas Tarefas</h1>
          <button onClick={handleLogout} className="text-red-600 text-sm">Sair</button>
        </div>

        <form onSubmit={handleCreate} className="mb-4 flex flex-col gap-2">
          <input
            type="text"
            placeholder="Título"
            className="border p-2 rounded"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            placeholder="Descrição"
            className="border p-2 rounded"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Adicionar</button>
        </form>

        <div className="space-y-3">
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} onChange={fetchTasks} />
          ))}
        </div>
      </div>
    </div>
  );
}