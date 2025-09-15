import { useState, useEffect } from "react";
import Relogio from "./components/Clock";
import Header from "./components/Header";
import TaskInput from "./components/TaskInput";
// import TaskList from "./components/TaskList";
import styles from "./App.module.css";

function App() {

  // Para pegar o item
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  // Vai executar o que ela pegar 
  const addTask = (task) => {
    setTasks([...tasks, { id: Date.now(),
       text: task, completed: false }]);
  };

  const editTask = (id, newText) => {
    setTasks(
      tasks.map((task) => 
        // ...task, desestrutura o objeto
        task.id === id ? { ...task, text: newText } : task
      )
    )
  }

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) => 
        // ...task, desestrutura o objeto
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const restoreTask = (id) => {
    setTasks(
      tasks.map((task) => 
        // ...task, desestrutura o objeto
        task.id === id ? { ...task, completed: false} : task
      )
    )
  }

  // Para ir até o LocalStorage e gravar
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);


  return (
    <div className={styles.div}>

      <div className={styles.relogioContainer}>
        <Header />
        <Relogio />
        <TaskInput addTask={addTask} />

        <div className={styles.listsContainer}>
            {/* <TaskList/> */}
        </div>
      </div>

    </div>
    
  );
}

export default App;
