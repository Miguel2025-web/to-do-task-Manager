import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";

interface Task {
  id: string;
  title: string;
  description: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState<Task | null>(null);

  useEffect(() => {
    const fetchTask = async () => {
      const { data } = await api.get(`/tasks/${id}`);
      setTask(data);
    };
    fetchTask();
  }, [id]);

  if (!task) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-600 text-lg">Carregando detalhes da tarefa...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto bg-white shadow-md rounded-xl p-6">
        <h1 className="text-2xl font-bold mb-4 text-gray-800">{task.title}</h1>
        <p className="text-gray-700 mb-4">{task.description}</p>

        <div className="text-sm text-gray-600 space-y-1">
          <p><strong>Status:</strong> {task.status}</p>
          <p><strong>Criada em:</strong> {new Date(task.createdAt).toLocaleString()}</p>
          <p><strong>Atualizada em:</strong> {new Date(task.updatedAt).toLocaleString()}</p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={() => navigate("/tasks")}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all"
          >
            Voltar para tarefas
          </button>
        </div>
      </div>
    </div>
  );
}