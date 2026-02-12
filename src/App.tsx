import { useEffect, useState } from "react";
import TodoItem from "./TodoItem";
import { Construction } from "lucide-react";

type Priority = "Urgente" | "Moyenne" | "Basse";

type Todo = {
  id: number;
  text: string;
  priority: Priority;
}


function App() {
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState<Priority>("Moyenne");
  const savedTodos = localStorage.getItem("todos");
  const initialTodos = savedTodos ? JSON.parse(savedTodos) : [];
  const [todos, setTodos] = useState<Todo[]>(initialTodos);

  const [filter, setFilter] = useState<Priority | "Tous">("Tous");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function addTodo() {
    if (input.trim() === "") return;
    const newTodo: Todo = {
      id: Date.now(),
      text: input,
      priority: priority,
    };

    const newTodos = [newTodo, ...todos];
    setTodos(newTodos);
    setInput("");
    setPriority("Moyenne");
    console.log(newTodos);
  }

  let filteredTodos: Todo[] = [];

  if (filter === "Tous") {
    filteredTodos = todos;
  } else {
    filteredTodos = todos.filter((todo) => todo.priority === filter);
  }

  const urgentCount = todos.filter((todo) => todo.priority === "Urgente").length;
  const moyenneCount = todos.filter((todo) => todo.priority === "Moyenne").length;
  const basseCount = todos.filter((todo) => todo.priority === "Basse").length;

  const totalCount = todos.length;

  function deleteTodo(id: number) {
    const newTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTodos);
  }

  const [selectedTodos, setSelectedTodos] = useState<Set<number>>(new Set());

  function toggleTodoSelection(id: number) {
    const newSelectedTodos = new Set(selectedTodos);
    if (newSelectedTodos.has(id)) {
      newSelectedTodos.delete(id);
    } else {
      newSelectedTodos.add(id);
    }
    setSelectedTodos(newSelectedTodos);
  }

  function deleteSelectedTodos() {
    const newTodos = todos.filter((todo) => !selectedTodos.has(todo.id));
    setTodos(newTodos);
    setSelectedTodos(new Set());
  }
  

  return (
    <div className="flex justify-center">
      <div className="w-2/3 flex flex-col gap-4 my-15 bg-base-300 p-5 rounded-2xl">
        <div className="flex gap-4">
          <input type="text" placeholder="Ajouter une tache..." className="input input-bordered w-full max-w-xs" value={input} onChange={(e) => setInput(e.target.value)} />
          <select className="select select-bordered w-full" value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
            <option value="Urgente">Urgente</option>
            <option value="Moyenne">Moyenne</option>
            <option value="Basse">Basse</option>
          </select>
          <button onClick={addTodo} className="btn btn-primary">Ajouter</button>
        </div>

        <div className="space-y-2 flex-1 h-fit">
          <div className="flex justify-between items-center">
            <div className="flex flex-wrap gap-4">
            <button className={`btn btn-soft ${filter === "Tous" ? "btn-primary" : ""}`}
              onClick={() => setFilter("Tous")}
            >
              Tous({totalCount})
            </button>
            <button className={`btn btn-soft ${filter === "Urgente" ? "btn-primary" : ""}`}
              onClick={() => setFilter("Urgente")}
            >
              Urgente({urgentCount})
            </button>
            <button className={`btn btn-soft ${filter === "Moyenne" ? "btn-primary" : ""}`}
              onClick={() => setFilter("Moyenne")}
            >
              Moyenne ({moyenneCount})
            </button>
            <button className={`btn btn-soft ${filter === "Basse" ? "btn-primary" : ""}`}
              onClick={() => setFilter("Basse")}
            >
              Basse ({basseCount})
            </button>
            
          </div>
          <div>
            <button onClick={deleteSelectedTodos} className="btn btn-primary"
            disabled={selectedTodos.size === 0}
            >
              Finir la selection ({selectedTodos.size})
            </button>
          </div>
          </div>

          

          <div>
            {filteredTodos.length > 0 ? (
              <ul className="divide-y divide-primary/20">
                {filteredTodos.map((todo) => (
                  <li key={todo.id} className="py-3">
                    <TodoItem todo={todo} deleteTodo={deleteTodo} isSelected={selectedTodos.has(todo.id)}
                      toggleTodoSelection={() => toggleTodoSelection(todo.id)} 
                      />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex items-center justify-center flex-col p-5">
                <Construction strokeWidth={1} className="w-40 h-40 text-primary" />
                <p className="text-lg font-bold">Aucune tache pour ce filtre</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
