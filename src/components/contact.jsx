import { FaInstagram, FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-900 text-white text-center">
      <h2 className="text-3xl font-bold mb-4">Contact</h2>
      <p className="text-gray-400 mb-8">
        Feel free to reach out through my social media
      </p>

      <div className="flex justify-center gap-6 text-3xl">
        
        <a
          href="https://instagram.com/4rraabb"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-pink-500 hover:scale-125 transition duration-300"
        >
          <FaInstagram />
        </a>

        <a
          href="https://wa.me/62895422527664"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-green-500 hover:scale-125 transition duration-300"
        >
          <FaWhatsapp />
        </a>

        <a
          href="https://linkedin.com/in/username"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-500 hover:scale-125 transition duration-300"
        >
          <FaLinkedin />
        </a>

        <a
          href="https://github.com/Sahrulafandi"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-gray-400 hover:scale-125 transition duration-300"
        >
          <FaGithub />
        </a>

      </div>
    </section>
  );
};

export default Contact;