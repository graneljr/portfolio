import { useNavigate } from "react-router-dom";
import { recent_projects } from "../utils/recentProjects";
import { ArrowLeft, FolderCode } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const MotionMain = motion.main;
const MotionHeader = motion.header;
const MotionDiv = motion.div;
const MotionArticle = motion.article;

const cardAnimation = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

const Projects = () => {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  return (
    <MotionMain
      className="inner-page"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
    >
      <div className="inner-nav">
        <button
          onClick={() => navigate("/")}
          className="text-link"
        >
          <ArrowLeft size={17} /> Back to Home
        </button>
      </div>
      <MotionHeader
        className="inner-header"
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.05 }}
      >
        <p className="eyebrow">Project archive</p>
        <h1>Things I’ve helped bring to life.</h1>
        <p>Web applications, mobile experiences, and school projects built to solve practical problems.</p>
      </MotionHeader>
      <MotionDiv
        className="project-grid"
        initial={reduceMotion ? false : "hidden"}
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
      >
        {recent_projects.map((item, index) => (
          <MotionArticle
            key={item.title}
            className="project-card"
            variants={reduceMotion ? undefined : cardAnimation}
            whileHover={reduceMotion ? undefined : { y: -3 }}
            transition={{ duration: 0.18 }}
          >
            <div className="project-number"><FolderCode size={16} /> <span>0{index + 1}</span></div>
            <h2>{item.title}</h2>
            <p>{item.desc}</p>
            <div className="tag-list">
              {item.tools.map((tool) => <span key={tool}>{tool}</span>)}
            </div>
          </MotionArticle>
        ))}
      </MotionDiv>
    </MotionMain>
  );
};

export default Projects;
