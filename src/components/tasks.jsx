import { ChevronRightIcon, Trash, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Tasks(props) {
  const navigate = useNavigate();

  function onSeeDetailsClick(task) {
    navigate(`/task?title=${task.title}&description=${task.description}`);
  }

  return (
    <ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
      {props.tasks.map((task) => (
        <li key={task.id} className="flex gap-2">
          <button
            onClick={() => props.onTaskClick(task.id)}
            className={`bg-slate-400 w-full text-left text-white p-2 rounded-md flex space-x-2 ${
              task.isCompleted && "line-through"
            }`}
          >
            {task.isCompleted && <Check />}
            {task.title}
          </button>
          <button
            className="bg-slate-400 p-2 text-white rounded-md"
            onClick={() => onSeeDetailsClick(task)}
          >
            <ChevronRightIcon />
          </button>
          <button
            onClick={() => props.onDeleteTaskClicked(task.id)}
            className="bg-slate-400 p-2 text-white rounded-md"
          >
            <Trash />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default Tasks;
