import { ArrowLeft, Code2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const PageNotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="not-found">
      <span className="error-code">404</span>
      <span className="error-label"><Code2 size={16} /> Page not found</span>
      <h1>Nothing to see here.</h1>
      <p>The page may have moved, or the address might be incorrect.</p>
      <div className="hero-actions">
        <button
          onClick={() => navigate("/")}
          className="button button-primary"
        >
          <ArrowLeft size={17} /> Go to Portfolio
        </button>
        <button
          onClick={() => navigate("/tech-stack")}
          className="button button-secondary"
        >
          <Code2 size={17} /> View Tech Stack
        </button>
      </div>
    </div>
  );
};

export default PageNotFound;
