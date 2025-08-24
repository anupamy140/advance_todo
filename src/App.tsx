import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Completed from "./pages/Completed";
import About from "./pages/About";
import { TodoProvider } from "./context/TodoContext";

export default function App() {
  return (
    <TodoProvider>
      <Router>
        <nav className="navbar">
          <Link to="/">Home</Link>
          <Link to="/completed">Completed</Link>
          <Link to="/about">About</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/completed" element={<Completed />} />
          <Route path="/about" element={<About />} />
        </Routes>

        {/* <footer className="footer">© 2025 My Todo App</footer> */}
      </Router>
    </TodoProvider>
  );
}
