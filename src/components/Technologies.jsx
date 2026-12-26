import {
  RiCss3Fill,
  RiHtml5Fill,
  RiReactjsFill,
  RiJavascriptFill,
  RiTailwindCssFill,
} from "react-icons/ri";
import { motion } from "motion/react";
import { DiPhotoshop } from "react-icons/di";
import { SiCoreldraw } from "react-icons/si";

const technologies = [
  {
    icon: <RiHtml5Fill className="text-7xl text-[#0096FF]" />,
    name: "HTML5",
  },
  {
    icon: <RiCss3Fill className="text-7xl text-[#8E44AD]" />,
    name: "CSS3",
  },
  {
    icon: <RiJavascriptFill className="text-7xl text-[#F7DC6F]" />,
    name: "JavaScript",
  },
  {
    icon: <RiTailwindCssFill className="text-7xl text-[#06B6D4]" />,
    name: "Tailwind CSS",
  },
  {
    icon: <RiReactjsFill className="text-7xl text-[#61DAFB]" />,
    name: "React",
  },
  {
    icon: <SiCoreldraw className="text-7xl text-[#26b008]" />,
    name: "CorelDraw",
  },
  {
    icon: <DiPhotoshop className="text-7xl text-[#61DAFB]" />,
    name: "Photoshop",
  },
];
const Technologies = () => {
  return (
    <section id="technologies" className="overflow-hidden py-24 md:py-32">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-display text-4xl md:text-6xl"
      >
        Tools I work with
      </motion.h1>
      <div className="editorial-rule mt-8 overflow-hidden border-b py-5">
        <div className="marquee-track flex w-max items-center">
          {[...technologies, ...technologies].map((item, index) => (
            <div
              key={`${item.name}-${index}`}
              className="flex min-w-[240px] items-center gap-4 border-r border-white/10 px-8"
            >
              <span className="[&>svg]:h-10 [&>svg]:w-10">{item.icon}</span>
              <p className="font-display text-xl font-semibold">{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technologies;
