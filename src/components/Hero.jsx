import { motion } from "motion/react";

const Hero = () => {
  return (
    <section id="hero" className="flex min-h-[820px] items-center pt-24 pb-16 md:min-h-screen">
      <div className="grid w-full items-end gap-12 lg:grid-cols-[1.35fr_0.65fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="flex flex-col"
        >
          <p className="mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#dfff00]">
            <span className="h-2 w-2 rounded-full bg-[#dfff00]" />
            Available for select projects
          </p>
          <h1 className="font-display max-w-5xl text-[clamp(3.7rem,8vw,7.5rem)] leading-[0.88]">
            Visual ideas.
            <span className="block text-[#dfff00]">Built for impact.</span>
          </h1>
          <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl text-lg leading-relaxed text-[#b9b5aa] md:text-xl">
              Visual designer and frontend developer creating flyers, brand
              identities, and fast digital experiences with a clear point of view.
            </p>
            <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-[#dfff00] px-6 py-3 text-sm font-bold text-[#0b0b0a] transition-transform hover:-translate-y-1"
            >
              View Projects
            </a>
            <a
              href="#design"
              className="rounded-full border border-[#dfff00]/60 px-6 py-3 text-sm font-semibold text-[#dfff00] transition-colors hover:bg-[#dfff00] hover:text-[#0b0b0a]"
            >
              Browse Designs
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-[#eeeae2] transition-colors hover:border-[#dfff00] hover:text-[#dfff00]"
            >
              Let’s Collaborate
            </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="editorial-rule grid grid-cols-2 gap-px bg-white/10 lg:grid-cols-1"
        >
          <div className="bg-[#0b0b0a] py-5 pr-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[#77736a]">Experience</p>
            <p className="mt-2 text-3xl font-semibold">4+ years</p>
          </div>
          <div className="bg-[#0b0b0a] py-5 pl-5 lg:pr-5 lg:pl-0">
            <p className="text-xs uppercase tracking-[0.22em] text-[#77736a]">Based in</p>
            <p className="mt-2 text-xl font-semibold">Accra, Ghana</p>
          </div>
          <div className="col-span-2 bg-[#0b0b0a] py-5 lg:col-span-1 lg:px-0">
            <p className="text-xs uppercase tracking-[0.22em] text-[#77736a]">Working worldwide</p>
            <p className="mt-2 text-xl font-semibold">Remote · Open to work</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
