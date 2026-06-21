import { useState } from "react";
import "./App.css";
import { FaSearch, FaBell } from "react-icons/fa";
import { IoSettingsSharp } from "react-icons/io5";
import { LiaBell } from "react-icons/lia";

function App() {


const [text, setText] = useState("");
const [todo, setTodo] = useState([]);
const [open, setOpen] = useState(false);


const addTask = () => {
  if (!text.trim()) return;

  setTodo((prev) => [
    ...prev,
    {
      id: Date.now(),
      text: text,
      done: false,
    },
  ]);

  setText("");
};

const toggleTask = (id) => {
  setTodo((prev) =>
    prev.map((item) =>
      item.id === id ? { ...item, done: !item.done } : item
    )
  );
 
};

const deleteTask = (id) => {
  
  setTodo((prev) => prev.filter((item) => item.id !== id));
};

const completedTasks = todo.filter(item => item.done);
const compteletedCount = todo.filter(item => item.done).length;
return (
  <>
    <div className="header-todo">
      <div className="header-list">
        <div className="input-box">
          <FaSearch className="search-icon" />
          <input
            className="input-bor"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="...search"
          />
          <button className="add-btn" onClick={addTask}>+Add</button>
        </div>
        <div className="navbar-actions">
          <button className="notification-btn"><FaBell /></button>
          <button className="settings-btn"><IoSettingsSharp /></button>
          <button className="avatar-btn">
            <img src="https://i.pravatar.cc/100" alt="avatar" className="avatar" />
          </button>
        </div>
      </div>

      <div className="todo-text">
        <h1 className="todo-title">Today's Focus</h1>
        <p className="todo-data">Thursday, October 24</p>

        <div className="task-text">
          <ul>
            {todo.map((item) => (
              <li className="task-li" key={item.id}>
                <div className="task-left">
  <label className="checkbox-label">
    <input
    className="checkbox-input"
      type="checkbox"
      checked={item.done}
      onChange={() => toggleTask(item.id)}
    />
    <span className={item.done ? "done-text" : " "}>
      {item.text}
    </span>
  </label>
  </div>
  <button
    className="delete-btn"
    type="button"
    onClick={(e) => {
      e.stopPropagation();
      if(!item.done) { 
      deleteTask(item.id);
      }
    }}
  >
    🗑️
  </button>
</li>
            ))}
          </ul>
        </div>
      </div>
      <h2
      className="completed-tasks"
  onClick={() => setOpen(prev => !prev)}
  style={{ cursor: "pointer" }}
>
  <span>{open ? "▼" : "▶"}</span>
  Completed Tasks ({compteletedCount})
</h2>

{open && (
  <ul>
    {completedTasks.map(item => (
      
      <li 
      key={item.id} className="completed-task">
         <input
    className="checkbox-input"
      type="checkbox"
      checked={item.done}
      onChange={() => toggleTask(item.id)}
    />
        {item.text}
      </li>
    ))}
  </ul>)}
     
    </div>
  </>
);
}

export default App;