export default function Contact() {
  return (
    <main className="container">
      <h1>Contact Me</h1>

      <p>If you want to work together, send me a message.</p>

      <form className="contactForm">
        <input type="text" placeholder="Your Name" required />

        <input type="email" placeholder="Your Email" required />

        <textarea placeholder="Your Message" rows="6" required />

        <button type="submit">Send Message</button>
      </form>
    </main>
  );
}
