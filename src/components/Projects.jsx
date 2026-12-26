import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import jodelImg from "../assets/images/jodel-clone.jpg";
import zippyCartImg from "../assets/images/zippycart.png";
import invoiceAppImg from "../assets/images/invoice-app.jpg";
import logWorldImg from "../assets/images/log-world.jpg";
import ak3ak3 from "../assets/images/designs/Ak3 Ak3 balm.png";
import emishair from "../assets/images/designs/Emi's Hair.jpeg";
import bellelove from "../assets/images/designs/Bellelove.jpeg";
import byHisGrace from "../assets/images/designs/By His Grace.jpeg";
import dorasKitchen from "../assets/images/designs/Dora's Kitchen.jpeg";
import felijaysCuisine from "../assets/images/designs/Felijay's Cuisine.jpeg";
import gyeNyame from "../assets/images/designs/Gye Nyame.jpeg";
import namingCeremony from "../assets/images/designs/Naming Cermony Card.jpeg";
import roofConstruction from "../assets/images/designs/Construction.jpeg";
import soulsLivingFaith from "../assets/images/designs/Souls Living Faith.jpeg";
import amandasIndomie from "../assets/images/designs/Amanda's Indomie.jpg";
import atuahene from "../assets/images/designs/Atuahene Funeral Flyer.jpg";
import ewukuba from "../assets/images/designs/Ewukuba Cold Store.jpg";
import filisBakery from "../assets/images/designs/Fili's Bakery.jpg";
import filisCloset from "../assets/images/designs/Fili's Closet.jpg";
import tilapia from "../assets/images/designs/Fresh Tilapia.jpg";
import laundry from "../assets/images/designs/Laundry.jpg";
import mavis from "../assets/images/designs/Mavis Store.jpg";
import technology from "../assets/images/designs/Technology.jpg";
import tillyBee from "../assets/images/designs/TillyBee.jpg";
import weddingInvitation from "../assets/images/designs/Wedding Invitation.jpg";

const Projects = () => {
  const [activeDesign, setActiveDesign] = useState(null);
  const [showAllDesigns, setShowAllDesigns] = useState(false);
  const [designFilter, setDesignFilter] = useState("All");

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveDesign(null);
      }
    };

    if (activeDesign) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeDesign]);

  const devProjects = [
    {
      title: "ZippyCart",
      image: zippyCartImg,
      description:
        "A premium commerce experience focused on crisp UI, fast navigation, and a refined shopping flow.",
      technologies: ["React", "Tailwind", "Vercel"],
      link: "https://zippy-cart.vercel.app",
      githubLink: "https://github.com/BennethA/ZippyCart",
      impact: "Speed-first UX / Product storytelling",
    },
    {
      title: "Travel Agency",
      image: logWorldImg,
      description:
        "A campaign-style travel site with immersive visuals and conversion-ready layout sections.",
      technologies: ["React", "Tailwind", "Motion", "Vercel"],
      link: "https://log-world.vercel.app/",
      githubLink: "https://github.com/BennethA/LogWorld",
      impact: "Storytelling / Lead capture",
    },
    {
      title: "Jodel Clone",
      image: jodelImg,
      description:
        "Anonymous social feed UX with clean interactions and fast content discovery.",
      technologies: ["React", "Tailwind", "UI Systems", "Vercel"],
      link: "https://jodel-clone.vercel.app",
      githubLink: "https://github.com/BennethA/Jodel-Clone",
      impact: "Community UX / Rapid iteration",
    },
    {
      title: "Invoice Management",
      image: invoiceAppImg,
      description:
        "Structured invoice builder designed for clarity, accuracy, and confident client delivery.",
      technologies: ["React", "Tailwind", "Vercel"],
      link: "https://formix-swart.vercel.app/",
      githubLink: "https://github.com/BennethA/Formix",
      impact: "Operational clarity",
    },
  ];

  const designProjects = [
    {
      title: "Ak3 Ak3 Balm Flyer",
      image: ak3ak3,
      description:
        "A crisp product flyer highlighting benefits, usage, and pricing with a retail-ready call to action.",
      tools: ["Photoshop", "CorelDRAW"],
      impact: "Product launch / Print-ready",
    },
    {
      title: "Emi's Hair Campaign",
      image: emishair,
      description:
        "A salon promo set built for instant recognition, bold offers, and shareable social layouts.",
      tools: ["Photoshop", "CorelDRAW"],
      impact: "Brand visibility / Social promo",
    },
    {
      title: "Amanda's Indomie",
      image: amandasIndomie,
      description:
        "An appetizing banner set spotlighting menu variety, event packages, and booking details.",
      tools: ["Photoshop", "CorelDRAW"],
      impact: "Event marketing",
    },
    {
      title: "Bellelove Catering",
      image: bellelove,
      description:
        "An appetizing banner set spotlighting menu variety, event packages, and booking details.",
      tools: ["Photoshop", "CorelDRAW"],
      impact: "Event marketing",
    },
    {
      title: "By His Grace",
      image: byHisGrace,
      description:
        "A faith-based poster with calm color, strong typography, and clear event details.",
      tools: ["Photoshop", "CorelDRAW"],
      impact: "Community event / Poster",
    },
    {
      title: "Dora's Kitchen",
      image: dorasKitchen,
      description:
        "Food banner concept featuring appetizing imagery, clear menu highlights, and an order CTA.",
      tools: ["Photoshop", "Canva"],
      impact: "Food marketing / Order",
    },
    {
      title: "Felijay's Cuisine",
      image: felijaysCuisine,
      description:
        "A clean catering flyer built for fast scanning with a focus on dishes and contact info.",
      tools: ["Photoshop", "CorelDRAW"],
      impact: "Catering promo",
    },
    {
      title: "Gye Nyame",
      image: gyeNyame,
      description:
        "A cultural poster centered on the emblem with elevated typography for a premium finish.",
      tools: ["Photoshop"],
      impact: "Cultural branding / Poster",
    },
    {
      title: "Naming Ceremony Card",
      image: namingCeremony,
      description:
        "An elegant invitation card with soft hierarchy, script accents, and clear ceremony details.",
      tools: ["CorelDRAW"],
      impact: "Event invite / Print-ready",
    },
    {
      title: "Roof Construction",
      image: roofConstruction,
      description:
        "A service flyer focused on trust, craftsmanship, and a straightforward inquiry call.",
      tools: ["CorelDRAW"],
      impact: "Service promo / Lead capture",
    },
    {
      title: "Souls Living Faith",
      image: soulsLivingFaith,
      description:
        "A ministry flyer with bold messaging, structured sections, and a clear invite path.",
      tools: ["Photoshop", "CorelDRAW"],
      impact: "Ministry event / Outreach",
    },
    {
      title: "Atuahene Funeral Flyer",
      image: atuahene,
      description:
        "A respectful memorial flyer presenting service details with clear visual hierarchy.",
      tools: ["Photoshop", "CorelDRAW"],
      impact: "Memorial / Event flyer",
    },
    {
      title: "Ewukuba Cold Store",
      image: ewukuba,
      description:
        "A retail promotion for a cold store, designed to make products and contact details easy to find.",
      tools: ["Photoshop", "CorelDRAW"],
      impact: "Retail promotion",
    },
    {
      title: "Fili's Bakery",
      image: filisBakery,
      description:
        "A bakery design showcasing fresh products in a clear, inviting promotional layout.",
      tools: ["Photoshop", "CorelDRAW"],
      impact: "Food / Retail promo",
    },
    {
      title: "Fili's Closet",
      image: filisCloset,
      description:
        "A fashion retail graphic bringing product imagery and store details together.",
      tools: ["Photoshop", "CorelDRAW"],
      impact: "Fashion / Retail promo",
    },
    {
      title: "Fresh Tilapia",
      image: tilapia,
      description:
        "A product flyer for fresh tilapia, with a direct layout for product and ordering information.",
      tools: ["Photoshop", "CorelDRAW"],
      impact: "Product promotion",
    },
    {
      title: "Laundry Service",
      image: laundry,
      description:
        "A service promotion that highlights laundry offerings and makes inquiries straightforward.",
      tools: ["Photoshop", "CorelDRAW"],
      impact: "Service promo",
    },
    {
      title: "Mavis Store",
      image: mavis,
      description:
        "A retail design presenting store products and details in a bold promotional format.",
      tools: ["Photoshop", "CorelDRAW"],
      impact: "Retail promotion",
    },
    {
      title: "Technology",
      image: technology,
      description:
        "A technology-themed promotional design with a focused product-led composition.",
      tools: ["Photoshop", "CorelDRAW"],
      impact: "Technology / Promotion",
    },
    {
      title: "TillyBee",
      image: tillyBee,
      description:
        "A branded promotional graphic designed to give the business a distinctive visual presence.",
      tools: ["Photoshop", "CorelDRAW"],
      impact: "Brand promotion",
    },
    {
      title: "Wedding Invitation",
      image: weddingInvitation,
      description:
        "A wedding invitation design balancing decorative detail with legible event information.",
      tools: ["CorelDRAW"],
      impact: "Wedding / Print-ready",
    },
  ];

  const getDesignCategory = (project) => {
    const searchableText =
      `${project.title} ${project.description} ${project.impact}`.toLowerCase();

    if (
      searchableText.includes("invitation") ||
      searchableText.includes("ceremony") ||
      searchableText.includes("wedding") ||
      searchableText.includes("memorial") ||
      searchableText.includes("funeral")
    ) {
      return "Invitations";
    }

    if (
      searchableText.includes("brand") ||
      searchableText.includes("cultural") ||
      searchableText.includes("ministry") ||
      searchableText.includes("community") ||
      searchableText.includes("retail")
    ) {
      return "Branding";
    }

    return "Flyers";
  };

  const designFilters = ["All", "Flyers", "Branding", "Invitations"];
  const filteredDesigns =
    designFilter === "All"
      ? designProjects
      : designProjects.filter(
          (project) => getDesignCategory(project) === designFilter,
        );
  const visibleDesigns = showAllDesigns
    ? filteredDesigns
    : filteredDesigns.slice(0, 9);

  return (
    <section id="projects" className="flex flex-col py-24 md:py-32">
      <div className="order-2">
      <motion.h1
        transition={{ duration: 0.5 }}
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="font-display text-4xl md:text-6xl"
      >
        Development Projects
      </motion.h1>
      <motion.p
        transition={{ duration: 0.5 }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="mt-5 max-w-2xl text-lg text-[#b9b5aa]"
      >
        A curated set of builds that highlight my focus on clean architecture,
        standout UI polish, and conversion-aware layout decisions.
      </motion.p>

      <motion.div className="mt-10 grid gap-x-6 gap-y-12 lg:grid-cols-2">
        {devProjects.map((project, index) => (
          <div
            key={index}
            className="project-card group border-t border-white/15 pt-5"
          >
            <motion.div
              transition={{ duration: 1.5 }}
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex h-[280px] w-full items-center overflow-hidden bg-[#171716]"
            >
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="project-image h-full w-full object-cover"
              />
            </motion.div>
            <motion.div
              transition={{ duration: 1.5 }}
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="mt-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h6 className="text-2xl font-semibold">{project.title}</h6>
                <span className="text-xs uppercase tracking-[0.18em] text-[#77736a]">
                  {project.impact}
                </span>
              </div>
              <p className="mt-3 max-w-xl text-[#b9b5aa]">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={project.link}
                  className="rounded-full bg-[#dfff00] px-4 py-2 text-xs font-bold text-[#0b0b0a]"
                >
                  View Live
                </a>
                <a
                  href={project.githubLink}
                  className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-[#eeeae2] hover:border-[#dfff00] hover:text-[#dfff00]"
                >
                  View Code
                </a>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((techs, idx) => (
                  <div
                    key={idx}
                    className="text-xs uppercase tracking-[0.15em] text-[#77736a]"
                  >
                    {techs}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        ))}
      </motion.div>
      </div>

      <div className="order-1">
      <motion.h2
        id="design"
        transition={{ duration: 0.5 }}
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="mt-24 font-display text-4xl md:text-6xl"
      >
        Design Projects
      </motion.h2>
      <motion.p
        transition={{ duration: 0.5 }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="mt-5 max-w-2xl text-lg text-[#b9b5aa]"
      >
        Visual work crafted for flyers, banners, and branded marketing assets
        that communicate quickly and look premium in print or digital spaces.
      </motion.p>

      <div className="mt-8 flex flex-wrap items-center gap-2" aria-label="Filter design projects">
        {designFilters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={designFilter === filter}
            onClick={() => {
              setDesignFilter(filter);
              setShowAllDesigns(false);
            }}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              designFilter === filter
                ? "border-[#dfff00] bg-[#dfff00] text-[#0b0b0a]"
                : "border-white/20 text-[#b9b5aa] hover:border-[#dfff00] hover:text-[#dfff00]"
            }`}
          >
            {filter}
            {filter === "All" && (
              <span className="ml-2 text-xs opacity-70">{designProjects.length}</span>
            )}
          </button>
        ))}
      </div>

      <motion.div className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {visibleDesigns.map((project) => (
            <div
              key={project.title}
              className="project-card group cursor-pointer"
              onClick={() => setActiveDesign(project)}
            >
              <motion.div
                transition={{ duration: 1.2 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="flex h-[260px] w-full items-center overflow-hidden border-t border-white/15 bg-[#171716] pt-5"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="project-image h-full w-full object-cover"
                />
              </motion.div>

              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <h6 className="text-xl font-semibold">{project.title}</h6>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#77736a]">
                    {project.impact}
                  </span>
                </div>
                <p className="mt-3 text-sm text-[#b9b5aa]">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tools.map((tool, idx) => (
                    <div
                      key={idx}
                      className="text-xs uppercase tracking-[0.15em] text-[#77736a]"
                    >
                      {tool}
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setActiveDesign(project);
                  }}
                  className="mt-5 inline-flex rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-[#eeeae2] hover:border-[#dfff00] hover:text-[#dfff00]"
                >
                  View Design
                </button>
              </div>
            </div>
        ))}
      </motion.div>

      <div className="mt-8 flex justify-center">
        <button
          type="button"
          aria-expanded={showAllDesigns}
          onClick={() => setShowAllDesigns((isShowingAll) => !isShowingAll)}
          className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-[#eeeae2] transition hover:border-[#dfff00] hover:text-[#dfff00]"
        >
          {showAllDesigns
            ? "Show fewer designs"
            : `See all ${filteredDesigns.length} designs`}
        </button>
      </div>
      </div>

      {activeDesign &&
        createPortal(
          <div
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 99999,
              background: "rgba(0, 0, 0, 0.85)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeDesign.title} preview`}
            onClick={() => setActiveDesign(null)}
          >
            <div
              style={{
                width: "100vw",
                height: "100dvh",
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close design preview"
                onClick={() => setActiveDesign(null)}
                className="fixed right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-[#0b0b0a] text-3xl leading-none text-white transition hover:border-[#dfff00] hover:text-[#dfff00]"
              >
                ×
              </button>
              <img
                src={activeDesign.image}
                alt={activeDesign.title}
                className="block h-full max-h-[calc(100dvh-110px)] w-full object-contain"
              />
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/15 bg-[#0b0b0a]/90 px-5 py-3 backdrop-blur">
                <span className="font-semibold">{activeDesign.title}</span>
                <span className="hidden text-xs uppercase tracking-[0.16em] text-[#77736a] sm:inline">
                  {getDesignCategory(activeDesign)}
                </span>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
};

export default Projects;
