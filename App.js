import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import MainPage from "./pages/MainPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AboutPage from "./pages/AboutPage";
import { useState } from "react";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false); // theme state

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={darkMode ? "app dark-mode" : "app light-mode"}>
      <Router>
        <Header search={search} setSearch={setSearch} toggleTheme={toggleTheme} darkMode={darkMode} />
        <div className="App">
          <Routes>
            <Route path="/" element={<MainPage search={search} />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;
