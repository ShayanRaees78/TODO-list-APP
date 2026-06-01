import { useEffect, useState } from "react";

const Home = () => {
  const [taskList, setTaskList] = useState([]);
  const [taskInput, setTaskInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    document.body.style.backgroundColor = "#c1caca";
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (taskInput.trim() === "") return;

    const updatedList = [...taskList];

    if (editIndex !== null) {
      updatedList[editIndex].text = taskInput;
      setEditIndex(null);
    } else {
      updatedList.push({
        text: taskInput,
        completed: false,
        date: new Date().toLocaleString(),
      });
    }

    setTaskList(updatedList);
    setTaskInput("");
  };

  const handleDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      const newTaskList = taskList.filter((_, i) => i !== index);
      setTaskList(newTaskList);
    }
  };

  const handleEdit = (index) => {
    setTaskInput(taskList[index].text);
    setEditIndex(index);
  };

  return (
    <div className="container-fluid p-3">
      <center><h2>Welcome to the TODO APP</h2></center>
      <center><h3>YOUR TASKS</h3></center>

      <form onSubmit={handleSubmit} className="d-flex justify-content-center mb-4">
        <input
          type="text"
          className="form-control w-50"
          placeholder="Add or edit task..."
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
        />

        <button className="btn btn-success ms-2" type="submit">
          {editIndex !== null ? "Update Task" : "Add Task"}
        </button>
      </form>

      <div className="task-list w-100">
        <h5 className="mb-3">Task Lists</h5>

        <ol className="list-group list-group-numbered">
          {taskList.map((task, index) => (
            <li
              key={index}
              className="list-group-item d-flex align-items-center"
            >
              <span
                className="flex-grow-1"
                style={{
                  textDecoration: task.completed ? "line-through" : "none",
                }}
              >
                {task.text}
                <small className="ms-2 text-muted">
                  ({task.date})
                </small>

                <input
                  type="checkbox"
                  className="ms-3"
                  checked={task.completed}
                  onChange={(e) => {
                    const updatedList = [...taskList];
                    updatedList[index].completed = e.target.checked;
                    setTaskList(updatedList);
                  }}
                />
              </span>

              <div className="d-flex">
                <button
                  onClick={() => handleEdit(index)}
                  className="btn btn-primary mx-3"
                >
                  ✏
                </button>

                <button
                  onClick={() => handleDelete(index)}
                  className="btn btn-danger mx-3"
                >
                  🗑
                </button>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <footer className="text-center mt-4">
        <p>&copy; 2026 TODO App. All rights reserved.</p>
        <p>Created by <a href="https://github.com/Erenjeager02" target="_blank" rel="noopener noreferrer" className="text-decoration-none">Shayan Raees</a>. Built with React and Bootstrap.</p>
      </footer>
    </div>
  );
};

export default Home;