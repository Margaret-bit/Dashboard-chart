"use client"

import { useState, useRef, useEffect } from "react"
import { Home, Layout, BadgeX as Widget, ChevronDown } from "lucide-react"
import "./sidebar.css"

const navItems = [
  {
    title: "Dashboard",
    icon: <Home size={20} />,
    submenu: [
      { title: "Default", href: "/" },
      { title: "Ecommerce", href: "/ecommerce" },
      { title: "CRM", href: "/crm" },
      { title: "Analytics", href: "/analytics" },
    ],
  },
  {
    title: "Layouts",
    icon: <Layout size={20} />,
    submenu: [
      { title: "Default", href: "/layouts/default" },
      { title: "Ecommerce", href: "/layouts/ecommerce" },
      { title: "Sidebar", href: "/layouts/sidebar" },
      { title: "Grid", href: "/layouts/grid" },
    ],
  },
  {
    title: "Components",
    icon: <Widget size={20} />,
    submenu: [
      { title: "Buttons", href: "/components/buttons" },
      { title: "Forms", href: "/components/forms" },
      { title: "Tables", href: "/components/tables" },
    ],
  },
  {
    title: "Widget",
    icon: <Widget size={20} />,
    // no submenu -> behaves as simple nav item
  },
]

export default function Sidebar() {
  const [openItems, setOpenItems] = useState([])
  const dropdownRefs = useRef({})

  useEffect(() => {
    function handleClickOutside(event) {
      const target = event.target
      let shouldClose = false

      openItems.forEach((itemTitle) => {
        if (dropdownRefs.current[itemTitle] && !dropdownRefs.current[itemTitle]?.contains(target)) {
          shouldClose = true
        }
      })

      if (shouldClose) {
        setOpenItems([])
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [openItems])

  const toggleAccordion = (itemTitle) => {
    console.log("[v0] Toggling accordion for:", itemTitle)
    console.log("[v0] Current open items before toggle:", openItems)

    setOpenItems((prev) => {
      const newOpenItems = prev.includes(itemTitle) ? prev.filter((item) => item !== itemTitle) : [...prev, itemTitle]

      console.log("[v0] New open items after toggle:", newOpenItems)
      return newOpenItems
    })
  }

  const handleNavigation = (href) => {
    console.log("[v0] Navigate to:", href)
  }

  return (
    <div className="sidebar">
      <div className="logo-section">
        <img src="https://demo.dashboardpack.com/admindek-html/assets/images/logo-white.svg" alt="Company Logo" className="logo" />
      </div>

      <div className="navigation-section">
        <label className="navigation-label">NAVIGATION</label>

        <nav className="nav-container">
          {navItems.map((item) => (
            <div key={item.title} className="nav-item" ref={(el) => (dropdownRefs.current[item.title] = el)}>
              {item.submenu ? (
                <>
                  <button
                    onClick={() => {
                      console.log("[v0] Accordion button clicked for:", item.title)
                      toggleAccordion(item.title)
                    }}
                    className={`nav-button ${openItems.includes(item.title) ? "active" : ""}`}
                  >
                    <span className="nav-icon">{item.icon}</span>
                    <span className="nav-text">{item.title}</span>
                    <ChevronDown size={16} className={`chevron ${openItems.includes(item.title) ? "rotated" : ""}`} />
                  </button>

                  <div className={`accordion-content ${openItems.includes(item.title) ? "open" : "closed"}`}>
                    <div className="submenu-container">
                      {item.submenu.map((subItem) => (
                        <button
                          key={subItem.title}
                          onClick={() => {
                            console.log("[v0] Submenu item clicked:", subItem.title, "href:", subItem.href)
                            handleNavigation(subItem.href)
                          }}
                          className="submenu-item"
                        >
                          {subItem.title}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <button onClick={() => handleNavigation(item.href || "#")} className="nav-button">
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-text">{item.title}</span>
                </button>
              )}
            </div>
          ))}
        </nav>
      </div>
    </div>
  )
}
