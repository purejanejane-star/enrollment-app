"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = (key: string) => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setOpenMenu(key);
  };

  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => {
      setOpenMenu(null);
    }, 150);
  };

  const menus = [
    { label: "Dashboard", key: "dashboard", href: "/" },
    {
      label: "Policy Inquiry",
      key: "policy",
      items: [
        { label: "Registrasi Payor", href: "/payor" },
        { label: "Registrasi Program Jaminan", href: "/masterjaminan" },
        { label: "Registrasi Participant", href: "/peserta" },
      ],
    },
    {
      label: "Claim Inquiry",
      key: "claim",
      items: [
        { label: "Summary", href: "/claim/summary" },
        { label: "History Claim", href: "/claim/history" },
      ],
    },
    { label: "Report", key: "report", href: "/report" },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="navbar-logo">⚕</span>
        <span className="navbar-title">Enrollment Portal</span>
      </div>
      <div className="navbar-menu">
        {menus.map((menu) =>
          menu.items ? (
            <div
              key={menu.key}
              className="navbar-dropdown"
              onMouseEnter={() => handleMouseEnter(menu.key)}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className={`navbar-item ${
                  openMenu === menu.key ? "active" : ""
                }`}
              >
                {menu.label}
                <span className="navbar-arrow">▾</span>
              </button>
              {openMenu === menu.key && (
                <div className="navbar-dropdown-menu">
                  {menu.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`navbar-dropdown-item ${
                        pathname === item.href ? "active" : ""
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <Link
              key={menu.key}
              href={menu.href!}
              className={`navbar-item ${
                pathname === menu.href ? "active" : ""
              }`}
            >
              {menu.label}
            </Link>
          )
        )}
      </div>
    </nav>
  );
}
