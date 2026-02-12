import { Trash } from "lucide-react";

type Priority = "Urgente" | "Moyenne" | "Basse";

type Todo = {
    id: number;
    text: string;
    priority: Priority;
}

type Props = {
    todo: Todo;
    deleteTodo: (id: number) => void;
    isSelected: boolean;
    toggleTodoSelection: (id: number) => void;
}

const TodoItem = ({ todo, deleteTodo, isSelected, toggleTodoSelection }: Props) => {
    return (
        <li className="p-3">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <input type="checkbox" className="checkbox checkbox-primary checkbox-sm" checked={isSelected} onChange={() => toggleTodoSelection(todo.id)} />
                    <span className="text-md font-bold">
                        <span>{todo.text}</span>
                        <span 
                        className={`badge badge-soft badge-sm ${todo.priority === "Urgente" ? "badge-error" : todo.priority === "Moyenne" ? "badge-warning" : "badge-success"}`}
                        >
                            {todo.priority}
                        </span>
                    </span>
                </div>

                <div>
                    <button
                    className="btn btn-error btn-sm btn-soft"
                    onClick={() => deleteTodo(todo.id)}
                    >
                    <Trash className="w-4 h-4" />
                    </button>
                </div>


            </div>
        </li>
    );
};

export default TodoItem;