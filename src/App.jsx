import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import { globalThemeStore } from "./zustand/globalThemeStore";
import TechStack from "./pages/TechStack";
import Projects from "./pages/Projects";
import PageNotFound from "./pages/PageNotFound";
const App = () => {
  const dark = globalThemeStore((state) => state.isDarkMode);
  return (
    <div className={`site-root ${dark ? "dark" : ""}`}>
      <div className="flex-grow flex flex-col items-center">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tech-stack" element={<TechStack />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </div>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Armando Granel Jr</span>
        <span>Designed and built with care.</span>
      </footer>
    </div>
  );
};

export default App;
