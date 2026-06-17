import { motion } from "framer-motion";

function Contact() {
  return (
    <section id="contact" className="section">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        <h2>Contact Me</h2>

        <form>
          <input type="text" placeholder="Name" />

          <input type="email" placeholder="Email" />

          <textarea placeholder="Message"></textarea>

          <button type="submit">
            Send Message
          </button>
        </form>
      </motion.div>
    </section>
  );
}

export default Contact;