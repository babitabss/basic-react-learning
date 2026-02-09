import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function ToggleText() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div>
      <h1>Show / Hide </h1>

      <button onClick={() => setIsVisible(!isVisible)}>
        Show 
      </button>

      <button onClick={() => setIsVisible(!isVisible)}>
        Hide
      </button>

      {isVisible && <p>This text is visible</p>}
    </div>
  );
}

function TodoApp() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  function addTodo(){
    if (todo.trim() == "") return;
    setTodos([...todos, todo]);
    setTodo("");
  }

  return (
    <div>
      <h1> Todo App</h1>

      <input
        type="text"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />

      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((item, index ) => (
          <li key={index}>{item}</li>
                                                                                                           ))}
      </ul>


    </div>
  );
}

function SimpleForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    alert(`Name: ${name}, Email: ${email}`);
    setName("");
    setEmail("");
  }

  return (
    <div>
      <h1>Simple Form</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name"
        />

        <br /><br />

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email"
        />

        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

function ThemeToggler() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div
      style={{
        backgroundColor: isDark ? "#222" : "#fff",
        color: isDark ? "#fff" : "#000",
        padding: "20px",
        marginTop: "20px"
      }}
    >
      <h1>{isDark ? "Dark Mode" : "Light Mode"}</h1>

      <button onClick={() => setIsDark(!isDark)}>
        Toggle Theme
      </button>
    </div>
  );
}

function App() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h1> Counter App</h1>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
      <button onClick={() => setCount(count -1)}>
        Decrease
      </button>
      <ToggleText/>
      <TodoApp />
      <SimpleForm/>
      <ThemeToggler/>

    </div>
  );
}
  export default App;

