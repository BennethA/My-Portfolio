import { motion } from "motion/react";
import { IoIosInformationCircle } from "react-icons/io";

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-display text-4xl md:text-6xl"
      >
        About my work
      </motion.h1>

      <div className="editorial-rule mt-8 grid gap-10 pt-8 lg:grid-cols-[0.65fr_1.35fr]">
        <div>
          <IoIosInformationCircle className="h-12 w-12 text-[#dfff00]" />
          <p className="mt-6 max-w-sm text-2xl font-semibold leading-snug">
            Design first. Built for clarity, attention, and conversion.
          </p>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xl leading-relaxed text-[#b9b5aa] md:text-2xl"
        >
          Hello! I am Benneth Addo, a frontend developer and visual designer
          focused on building high-impact web experiences that feel premium,
          performant, and clear. My strength is combining React, Motion, and
          Tailwind CSS with brand-forward design for flyers, banners, and
          marketing assets that align teams around a sharp visual story. I care
          deeply about clean structure, accessible UX, and detail-driven
          interactions.
        </motion.p>
      </div>
    </section>
  );
};

export default About;
