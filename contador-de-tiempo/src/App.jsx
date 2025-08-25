import React, { useState, useEffect, useMemo } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [time, setTime] = useState(0);
  const [taskName, setTaskName] = useState("");
  const [running, setRunning] = useState(false);

  // 1. useEffect: Maneja el temporizador principal
  useEffect(() => {
    let intervalId;
    if (running) {
      intervalId = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }
    // Función de limpieza para detener el temporizador
    return () => clearInterval(intervalId);
  }, [running]);

  // 2. useMemo: Calcula el tiempo total de las tareas de forma eficiente
  const totalDuration = useMemo(() => {
    console.log("Recalculando el tiempo total de las tareas...");
    return tasks.reduce((sum, task) => sum + task.duration, 0);
  }, [tasks]);

  // Funciones para manejar la lógica de la aplicación
  const handleAddTask = (e) => {
    e.preventDefault();
    if (taskName.trim() === "") return;
    const newTask = {
      id: Date.now(),
      name: taskName,
      duration: 0,
      running: false,
    };
    setTasks([...tasks, newTask]);
    setTaskName("");
  };

  const handleStartStopTask = (id) => {
    setTasks(
      tasks.map(
        (task) =>
          task.id === id
            ? { ...task, running: !task.running }
            : { ...task, running: false } // Detiene otras tareas
      )
    );
    // Controla el temporizador principal
    const taskToUpdate = tasks.find((task) => task.id === id);
    if (taskToUpdate) {
      setRunning(!taskToUpdate.running);
    }
  };

  // La función handleTick dentro del useEffect
  useEffect(() => {
    const handleTick = () => {
      setTasks((currentTasks) =>
        currentTasks.map((task) => {
          if (task.running) {
            return { ...task, duration: task.duration + 1 };
          }
          return task;
        })
      );
    };

    const intervalId = setInterval(handleTick, 1000);
    return () => clearInterval(intervalId);
  }, [running]); // La dependencia es `running`

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div className="container">
      <h1>Contador de Tareas</h1>

      <div className="timer">
        Tiempo Total del Reloj: <span>{formatTime(time)}</span>
      </div>

      <div className="total-duration">
        Duración Total de Tareas: <span>{formatTime(totalDuration)}</span>
      </div>

      <form onSubmit={handleAddTask} className="task-form">
        <input
          type="text"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          placeholder="Escribe el nombre de la tarea"
        />
        <button type="submit">Agregar Tarea</button>
      </form>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task-item">
            <span>{task.name}</span>
            <span>{formatTime(task.duration)}</span>
            <button
              onClick={() => handleStartStopTask(task.id)}
              className={task.running ? "stop" : ""}
            >
              {task.running ? "Detener" : "Iniciar"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
