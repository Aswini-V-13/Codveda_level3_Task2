import { motion } from "framer-motion";

function Stats() {
  const stats = [
    { number: "6+", text: "Projects Completed" },
    { number: "12+", text: "Technologies Learned" },
    { number: "1+", text: "Year Learning Journey" },
  ];

  return (
    <section className="section">
      <h2>Achievements</h2>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            className="stat-card"
            whileHover={{ scale: 1.1 }}
          >
            <h1>{stat.number}</h1>
            <p>{stat.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Stats;