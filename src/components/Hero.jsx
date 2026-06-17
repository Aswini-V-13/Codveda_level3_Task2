import { motion } from "framer-motion";
import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section id="hero" className="hero">
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <img src={profile} alt="Achu" className="profile-img" />

        <h1>Hi, I'm Achu 👋</h1>

        <h2>Frontend Developer</h2>

        <p>
          Passionate about building responsive and interactive web
          applications using React.js and modern web technologies.
        </p>

        <div className="hero-buttons">
          <button>Download Resume</button>

          <a href="#" className="social-btn">
            GitHub
          </a>

          <a href="#" className="social-btn">
            LinkedIn
          </a>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;