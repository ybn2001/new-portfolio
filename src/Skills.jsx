import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaBootstrap,
  FaGitAlt,
  FaGithub,
  FaPhp,
  FaCode,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";

import { SiJquery, SiXampp, SiTailwindcss, SiMysql } from "react-icons/si";

export default function Skills() {
  const skills = [
    { icon: <FaHtml5 />, name: "HTML5", color: "text-orange-500" },
    { icon: <FaCss3Alt />, name: "CSS3", color: "text-blue-500" },
    { icon: <FaJs />, name: "JavaScript", color: "text-yellow-500" },
    { icon: <FaReact />, name: "React", color: "text-cyan-400" },
    { icon: <FaBootstrap />, name: "Bootstrap", color: "text-purple-500" },
    { icon: <SiTailwindcss />, name: "Tailwind", color: "text-cyan-400" },
    { icon: <SiJquery />, name: "jQuery", color: "text-blue-600" },
    { icon: <FaPhp />, name: "PHP", color: "text-indigo-400" },
    { icon: <SiMysql />, name: "MySQL", color: "text-orange-600" },
    { icon: <FaGitAlt />, name: "Git", color: "text-orange-600" },
    { icon: <FaGithub />, name: "GitHub", color: "text-white" },
  ];

  const tools = [
    { icon: <FaCode />, name: "VS Code", color: "text-blue-500" },
    { icon: <SiXampp />, name: "XAMPP", color: "text-orange-500" },
    { icon: <FaNodeJs />, name: "Node.js", color: "text-green-500" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="skills" className="py-20 px-6 bg-zinc-950 text-gray-200 border-t border-zinc-800">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-6xl mx-auto"
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-white mb-4 text-center"
        >
          Technical Stack
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-gray-400 text-center mb-12 max-w-2xl mx-auto"
        >
          Technologies and tools I work with to build amazing web experiences
        </motion.p>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {skills.map((skill, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Skill icon={skill.icon} name={skill.name} color={skill.color} />
            </motion.div>
          ))}
        </motion.div>

        {/* Tools Section */}
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-semibold text-white mt-16 mb-8 text-center"
        >
          Tools & Environment
        </motion.h3>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {tools.map((tool, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Skill icon={tool.icon} name={tool.name} color={tool.color} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

function Skill({ icon, name, color }) {
  return (
    <div className="group bg-zinc-900/50 p-6 rounded-xl border border-zinc-800 hover:border-zinc-600 hover:scale-105 transition-all duration-300 backdrop-blur-sm">
      <div className={`text-4xl mb-4 flex justify-center ${color} group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <p className="text-gray-400 font-medium group-hover:text-white transition-colors">
        {name}
      </p>
    </div>
  );
}
