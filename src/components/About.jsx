import { motion } from "framer-motion";

function About() {
  return (
    <section id="about" className="section">
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <h2>About Me</h2>

        <p>
          I'm a Frontend Developer passionate about creating modern,
          responsive, and user-friendly web applications.
        </p>
      </motion.div>
    </section>
  );
}

export default About;