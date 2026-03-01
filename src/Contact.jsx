import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

export default function Contact() {
  const contactInfo = [
    {
      icon: <FaEnvelope />,
      label: "Email",
      value: "yousufnazib888@gmail.com",
      link: "mailto:yousufnazib888@gmail.com",
    },
    {
      icon: <FaPhone />,
      label: "Phone",
      value: "+880 1777199236",
      link: "tel:+8801777199236",
    },
    {
      icon: <FaMapMarkerAlt />,
      label: "Location",
      value: "Sylhet, Bangladesh",
      link: null,
    },
  ];

  const socialLinks = [
    { icon: <FaGithub />, name: "GitHub", url: "https://github.com/ybn2001/", color: "hover:text-gray-300" },
    { icon: <FaLinkedin />, name: "LinkedIn", url: "https://linkedin.com/", color: "hover:text-blue-500" },
  ];

  return (
    <section id="contact" className="py-20 px-6 bg-zinc-950 text-gray-200 border-t border-zinc-800">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-4xl mx-auto"
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold text-white mb-4 text-center"
        >
          Get in Touch
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-gray-400 text-center mb-12"
        >
          I'm always interested in hearing about new opportunities and exciting projects.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-zinc-900/50 rounded-2xl border border-zinc-800 p-8 backdrop-blur-sm"
        >
          {/* Contact Info Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * index }}
                className="text-center"
              >
                {info.link ? (
                  <a
                    href={info.link}
                    className="group block p-4 rounded-lg hover:bg-zinc-800/50 transition"
                  >
                    <div className="text-2xl text-blue-400 mb-2 group-hover:scale-110 transition">
                      {info.icon}
                    </div>
                    <h3 className="text-white font-medium mb-1">{info.label}</h3>
                    <p className="text-gray-400 text-sm break-all">{info.value}</p>
                  </a>
                ) : (
                  <div className="p-4">
                    <div className="text-2xl text-blue-400 mb-2">{info.icon}</div>
                    <h3 className="text-white font-medium mb-1">{info.label}</h3>
                    <p className="text-gray-400 text-sm">{info.value}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex flex-col items-center gap-6">
            <h3 className="text-white font-semibold">Connect with me</h3>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`text-2xl text-gray-400 ${social.color} transition-colors`}
                  title={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
              <motion.a
                href="https://github.com/ybn2001/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-800 text-white rounded-lg hover:bg-zinc-700 transition border border-zinc-700"
              >
                <FaGithub />
                <span>Visit GitHub</span>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}