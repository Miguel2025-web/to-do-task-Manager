import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

interface Task {
  id: string;
  title: string;
  description: string;
  status: string;
}

export default function TaskItem({
  task,
  onChange,
}: {
  task: Task;
  onChange: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const navigate = useNavigate();

  const toggleStatus = async () => {
    const newStatus = task.status === "concluída" ? "pendente" : "concluída";
    await api.put(`/tasks/${task.id}`, { status: newStatus });
    onChange();
  };

  const handleDelete = async () => {
    await api.delete(`/tasks/${task.id}`);
    onChange();
  };

  const handleUpdate = async () => {
    await api.put(`/tasks/${task.id}`, { title, description });
    setEditing(false);
    onChange();
  };

  return (
    <div className="border border-gray-200 bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col gap-3">
      {editing ? (
        <>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />

          <div className="flex flex-wrap gap-3 mt-2">
            <button
              onClick={toggleStatus}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                task.status === "concluída"
                  ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
                  : "bg-green-600 text-white hover:bg-green-700"
              }`}
            >
              {task.status === "concluída" ? "Desmarcar" : "Concluir"}
            </button>

            <button
              onClick={handleUpdate}
              className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all"
            >
              Salvar
            </button>

            <button
              onClick={() => setEditing(false)}
              className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 font-medium hover:bg-gray-300 transition-all"
            >
              Cancelar
            </button>

            <button
              onClick={handleDelete}
              className="px-4 py-2 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700 transition-all"
            >
              Excluir
            </button>
          </div>
        </>
      ) : (
        <>
          <div>
            <h3
              className={`font-semibold text-lg ${
                task.status === "concluída"
                  ? "line-through text-gray-500"
                  : "text-gray-800"
              }`}
            >
              {task.title}
            </h3>
            <p className="text-sm text-gray-600">{task.description}</p>
          </div>

          <div className="flex flex-wrap gap-3 mt-2">
            <button
              onClick={toggleStatus}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                task.status === "concluída"
                  ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
                  : "bg-green-600 text-white hover:bg-green-700"
              }`}
            >
              {task.status === "concluída" ? "Desmarcar" : "Concluir"}
            </button>

            <button
              onClick={() => setEditing(true)}
              className="px-4 py-2 ml-5 rounded-lg bg-yellow-400 text-white font-medium hover:bg-yellow-500 transition-all"
            >
              Editar
            </button>

            <button
              onClick={() => navigate(`/tasks/${task.id}`)}
              className="px-4 py-2 ml-5 rounded-lg bg-gray-200 text-gray-700 font-medium hover:bg-gray-300 transition-all"
            >
              Detalhes da tarefa
            </button>

            <button
              onClick={handleDelete}
              className="px-4 py-2 ml-5 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700 transition-all"
            >
              Excluir
            </button>
          </div>
        </>
      )}
    </div>
  );
}