import { ArrowLeft, Layers3 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { techstack } from "../utils/techStack";
import { motion, useReducedMotion } from "motion/react";

const MotionMain = motion.main;
const MotionHeader = motion.header;
const MotionDiv = motion.div;
const MotionSection = motion.section;

const cardAnimation = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

const TechStack = () => {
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
        <p className="eyebrow">Toolkit</p>
        <h1>Tools I use to turn ideas into products.</h1>
        <p>I choose technology based on the problem—not the trend—and keep expanding this toolkit as I learn.</p>
      </MotionHeader>
      <MotionDiv
        className="toolkit-grid"
        initial={reduceMotion ? false : "hidden"}
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
      >
        {techstack.map((stack, index) => (
          <MotionSection
            key={stack.label}
            className="toolkit-card"
            variants={reduceMotion ? undefined : cardAnimation}
            whileHover={reduceMotion ? undefined : { y: -3 }}
            transition={{ duration: 0.18 }}
          >
            <div className="toolkit-card-header">
              <span className="toolkit-icon"><Layers3 size={16} /></span>
              <div>
                <span className="toolkit-number">0{index + 1}</span>
                <h2>{stack.label}</h2>
              </div>
              <span className="toolkit-count">{stack.items.length}</span>
            </div>
            <div className="toolkit-items">
            {stack.items.map((item)=> (
              <span key={item}>{item}</span>
            ))}
            </div>
          </MotionSection>
        ))}
      </MotionDiv>
    </MotionMain>
  );
};

export default TechStack;
