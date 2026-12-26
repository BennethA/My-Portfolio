import { useEffect, useState } from "react";
import { BiMenu, BiX } from "react-icons/bi";
import { Link, NavLink } from "react-router-dom";

const navigate = [
  { path: "hero", name: "Home" },
  { path: "about", name: "About" },
  { path: "technologies", name: "Technologies" },
  { path: "design", name: "Designs" },
  { path: "projects", name: "Web Projects" },
  { path: "contact", name: "Contact" },
];

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const handleScroll = (anchor) => {
    const section = document.querySelector(`#${anchor}`);
    section?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const sections = navigate
      .map((item) => document.querySelector(`#${item.path}`))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-35% 0px -55%", threshold: [0.05, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed left-0 right-0 top-0 z-30 px-5 md:px-10 lg:px-16">
      <div className="mx-auto mt-4 flex max-w-[1440px] items-center justify-between border-b border-white/10 bg-[#0b0b0a]/90 py-3 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#dfff00] text-sm font-bold text-[#0b0b0a]">
            BA
          </div>
          <div className="leading-tight">
            <p className="font-display text-base sm:text-lg">Benneth Addo</p>
            <p className="hidden text-xs text-[#a8a398] md:block">
              Visual Designer & Developer
            </p>
          </div>
        </div>

        <div className="hidden md:block">
          <ul className="flex items-center gap-6 text-sm text-[#b9b5aa]">
            {navigate.map((item, index) => (
              <li key={index}>
                <NavLink
                  className={`border-b pb-1 transition-colors ${
                    activeSection === item.path
                      ? "border-[#dfff00] text-[#eeeae2]"
                      : "border-transparent hover:text-[#dfff00]"
                  }`}
                  to="#"
                  onClick={() => handleScroll(item.path)}
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={() => setOpenMenu(!openMenu)}
          aria-expanded={openMenu}
          aria-controls="mobile-menu"
          aria-label={openMenu ? "Close menu" : "Open menu"}
          className="text-2xl text-[#eeeae2] hover:text-[#dfff00] md:hidden"
        >
          {openMenu ? <BiX /> : <BiMenu />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`fixed left-5 right-5 top-[72px] md:hidden max-h-[70vh] overflow-auto border border-white/10 bg-[#0b0b0a]/95 px-6 py-6 text-sm text-[#eeeae2] backdrop-blur-xl transition-all duration-300 ${
          openMenu ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-4 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-4">
          {navigate.map((item, index) => (
            <li key={index} className="flex">
              <Link
                to="#"
                onClick={() => {
                  setOpenMenu(false);
                  handleScroll(item.path);
                }}
                className={`w-full py-1 text-left ${
                  activeSection === item.path ? "text-[#dfff00]" : "hover:text-[#dfff00]"
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
