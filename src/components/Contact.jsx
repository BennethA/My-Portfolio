import { motion } from "motion/react";
import { MdEmail } from "react-icons/md";
import { BsGithub } from "react-icons/bs";
import { FaSquareXTwitter, FaWhatsapp, FaTiktok } from "react-icons/fa6";

const Contact = () => {
  const socials = [
    {
      link: "http://wa.me/0539540191",
      icon: <FaWhatsapp />,
      name: "WhatsApp",
      detail: "Quick chat",
    },
    {
      link: "http://x.com/roi_benn",
      icon: <FaSquareXTwitter />,
      name: "X",
      detail: "Design thoughts",
    },
    {
      link: "mailto:addobenneth6@gmail.com",
      icon: <MdEmail />,
      name: "Gmail",
      detail: "Email me",
    },
    {
      link: "https://github.com/BennethA",
      icon: <BsGithub />,
      name: "GitHub",
      detail: "Code portfolio",
    },
    {
      link: "https://www.tiktok.com/@roinneth",
      icon: <FaTiktok />,
      name: "TikTok",
      detail: "@roinneth",
    },
  ];
  return (
    <section id="contact" className="pb-28 pt-24 md:pt-32">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-display text-5xl leading-[0.95] md:text-7xl"
      >
        Let’s make
        <span className="block text-[#dfff00]">something great.</span>
      </motion.h2>
      <div className="editorial-rule mt-10 grid gap-10 pt-8 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs uppercase tracking-[0.25em] text-[#dfff00]">Availability</p>
          <p className="mt-5 max-w-xl text-xl leading-relaxed text-[#b9b5aa]">
            If you have a launch, redesign, or new product concept, I can help
            shape the interface, design marketing assets, and ship the React
            build.
          </p>
          <a
            href="mailto:addobenneth6@gmail.com"
            className="mt-7 inline-flex rounded-full bg-[#dfff00] px-6 py-3 text-sm font-bold text-[#0b0b0a] transition-transform hover:-translate-y-1"
          >
            Send an Email
          </a>
        </motion.div>

        <div className="flex flex-col gap-3">
          {socials.map((social, index) => (
            <motion.a
              key={index}
              href={social.link}
              target={social.link.startsWith("http") ? "_blank" : undefined}
              rel={social.link.startsWith("http") ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="editorial-rule flex items-center justify-between gap-3 py-4 text-[#b9b5aa] transition-colors hover:text-[#dfff00]"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl text-[#dfff00]">{social.icon}</span>
                <div>
                  <p className="font-semibold text-white">{social.name}</p>
                  <p className="text-xs uppercase tracking-[0.25em] text-[#77736a]">
                    {social.detail}
                  </p>
                </div>
              </div>
              <span className="text-sm text-[#77736a]">→</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
