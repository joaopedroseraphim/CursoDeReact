import { useEffect, useState } from "react";
import AddTask from "./components/AddTask";
import Tasks from "./components/tasks";
import Title from "./components/Title";

function App() {
  // const [tasks, setTasks] = useState([
  //   {
  //     id: 1,
  //     title: "estudar progamação",
  //     description: "estudar react para desenvolver layouts interativos",
  //     isCompleted: false,
  //   },
  //   {
  //     id: 2,
  //     title: "estudar react",
  //     description: "estudar react para desenvolver layouts interativos",
  //     isCompleted: false,
  //   },
  // ]);

  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks") || "[]"),
  );

  //quando tasks for alterada a funcao sera acionada
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function onTaskClick(taskId) {
    const newTasks = tasks.map((task) => {
      // preciso atualizar esta tarefa
      if (task.id === taskId) {
        return { ...task, isCompleted: !task.isCompleted };
      }

      // não preciso atualizar essa tarefa
      return task;
    });

    setTasks(newTasks);
  }

  function onDeleteTaskClicked(taskId) {
    const newTasks = tasks.filter((task) => task.id !== taskId);
    setTasks(newTasks);
  }

  function onAddTaskSubmit(title, description) {
    const newTask = {
      id: tasks.length + 1,
      title,
      description,
      isCompleted: false,
    };
    setTasks([...tasks, newTask]);
  }

  return (
    <div className="w-screen h-screen bg bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <Title>Gerenciador de tarefas</Title>
        <AddTask onAddTaskSubmit={onAddTaskSubmit} />
        <Tasks
          tasks={tasks}
          onTaskClick={onTaskClick}
          onDeleteTaskClicked={onDeleteTaskClicked}
        />
      </div>
    </div>
  );
}

export default App;
