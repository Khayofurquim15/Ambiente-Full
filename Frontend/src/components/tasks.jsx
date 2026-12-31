import React from "react";
import { useState } from "react";

function Tasks() {

    const [tasks, setTasks] = useState({
        task1: false,
        task2: false,
        task3: false
    });

    const [message, setMessage] = useState("");

    setTimeout(() => {
        setMessage("Se passou 5 segundos.");
        console.log("Se passou 5 segundos.");
    }, 5000); // ex: 1000 = 1 segundo

  return (
    <div>
      <h1>Aprendendo a usar Branchs</h1>

      <h2>Complete as tarefas</h2>

        <form>

            <input
              type="checkbox"
              id="task1" name="task1"
              value="task1"
              checked={tasks.task1}
              onChange={(e) => setTasks({...tasks, task1: e.target.checked})}
            />
            <label htmlFor="task1">Task 1</label>

            <input
              type="checkbox"
              id="task2" name="task2"
              value="task2"
              checked={tasks.task2}
              onChange={(e) => setTasks({...tasks, task2: e.target.checked})}
            />
            <label htmlFor="task2">Task 2</label>

            <input
              type="checkbox"
              id="task3" name="task3"
              value="task3"
              checked={tasks.task3}
              onChange={(e) => setTasks({...tasks, task3: e.target.checked})}
            />
            <label htmlFor="task3">Task 3</label>

        </form>

        <p>Você selecionou as seguintes tarefas:</p>
        <ul>
            {tasks.task1 && <li>Task 1</li>}
            {tasks.task2 && <li>Task 2</li>}
            {tasks.task3 && <li>Task 3</li>}
        </ul>

        <p>{message}</p>

    </div>
  );
}

export default Tasks;