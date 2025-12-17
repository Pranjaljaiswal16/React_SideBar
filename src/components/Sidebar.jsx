import { animate, AnimatePresence, motion } from "framer-motion";
import { path, tr } from "framer-motion/client";
import { useState } from "react";
import { FaBars, FaRegUserCircle, FaSearch } from "react-icons/fa";
import { FcAbout } from "react-icons/fc";
import { IoHomeSharp, IoSettingsSharp } from "react-icons/io5";
import { NavLink } from "react-router-dom";

const routes = [
  { path: "/", name: "Home", icon: <IoHomeSharp /> },
  { path: "/about", name: "About", icon: <FcAbout /> },
  { path: "/setting", name: "Settings", icon: <IoSettingsSharp /> },
  {
    path: "/users",
    name: "Users",
    icon: <FaRegUserCircle />,
  },
];

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const inputAnimation = {
    hidden: {
      width: 0,
      padding: 0,
      opacity: 0,
      transition: {
        duration: 0.2,
      },
    },
    show: {
      width: "160px",
      padding: "5px 15px",
      opacity: 1,
      transition: {
        duration: 0.2,
      },
    },
  };

  const showAnimation = {
    hidden: {
      width: 0,
      opacity: 0,

      transition: {
        duration: 0.5,
      },
    },
    show: {
      width: "auto",

      opacity: 1,
      transition: {
        duration: 0.2,
      },
    },
  };

  return (
    <div className="main_container">
      <motion.div
        animate={{
          width: isOpen ? "200px" : "50px",
          transition: {
            type: "spring",
            duration: 0.5,
            damping: 9,
          },
        }}
        className="sidebar"
      >
        {/* Top Section */}
        <div className="top_section">
          {isOpen === true ? (
            <motion.h1
              variants={showAnimation}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="logo"
            >
              SIDEBAR
            </motion.h1>
          ) : (
            ""
          )}

          <button onClick={() => setIsOpen(!isOpen)}>
            <div className="bars">
              <FaBars />
            </div>
          </button>
        </div>

        {/* Second Section */}

        <div className="Searchbar">
          <div className="search_icon">
            <FaSearch />
          </div>

          <AnimatePresence>
            {isOpen === true ? (
              <motion.input
                initial="hidden"
                animate="show"
                exit={"hidden"}
                variants={inputAnimation}
                type="text"
                placeholder="Search..."
              />
            ) : (
              ""
            )}
          </AnimatePresence>
        </div>

        {/* Third Section */}

        <section className="routes">
          {routes.map((route) => {
            return (
              <NavLink
                activeClassName="active"
                to={route.path}
                key={route.name}
                className={"link"}
              >
                <div className="icons">{route.icon}</div>

                <AnimatePresence
                  variants={showAnimation}
                  initial="hidden"
                  animate="show"
                  exit="hidden"
                >
                  {isOpen === true ? (
                    <motion.div className="link_txt">{route.name}</motion.div>
                  ) : (
                    ""
                  )}
                </AnimatePresence>
              </NavLink>
            );
          })}
        </section>
      </motion.div>
    </div>
  );
};

export default Sidebar;
