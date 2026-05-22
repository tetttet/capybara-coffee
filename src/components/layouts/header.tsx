"use client";

import React, { useState } from "react";
import { ChevronDown, MapPin, Menu, X } from "lucide-react";

type SubMenuItem = {
  label: string;
  href: string;
};

type NavItem = {
  label: string;
  href: string;
  hasDropdown?: boolean;
  subMenu?: SubMenuItem[];
};

const navItems: NavItem[] = [
  {
    label: "Rewards",
    href: "#",
    hasDropdown: true,
    subMenu: [
      {
        label: "CC Rewards",
        href: "#",
      },
      {
        label: "How it works",
        href: "#",
      },
      {
        label: "Earn Stars",
        href: "#",
      },
      {
        label: "Redeem Rewards",
        href: "#",
      },
    ],
  },
  {
    label: "Menu",
    href: "#",
  },
  {
    label: "Corporate Solutions",
    href: "#",
  },
  {
    label: "Social Responsibility",
    href: "#",
    hasDropdown: true,
    subMenu: [
      {
        label: "People",
        href: "#",
      },
      {
        label: "Planet",
        href: "#",
      },
      {
        label: "Community",
        href: "#",
      },
      {
        label: "Ethical Sourcing",
        href: "#",
      },
    ],
  },
  {
    label: "Career",
    href: "#",
  },
  {
    label: "Cup Design Call",
    href: "#",
  },
];

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(
    null
  );

  const toggleMobileDropdown = (label: string) => {
    setOpenMobileDropdown((prev) => (prev === label ? null : label));
  };

  return (
    <>
      <header className="relative z-50 w-full border-b border-gray-100 bg-white">
        <div className="flex h-[82px] items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-8">
            <a
              href="#"
              className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-full bg-[#006241]"
              aria-label="CC Home"
            >
              <span className="text-xl font-extrabold tracking-tight text-white">
                CC
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-7 lg:flex">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="group relative inline-flex items-center"
                >
                  <a
                    href={item.href}
                    className="flex items-center gap-1 py-2 text-[13px] font-extrabold uppercase tracking-[0.01em] text-black transition-colors hover:text-[#00754a]"
                  >
                    {item.label}

                    {item.hasDropdown && (
                      <ChevronDown
                        size={15}
                        strokeWidth={2.3}
                        className="transition-transform duration-200 group-hover:rotate-180"
                      />
                    )}
                  </a>

                  {item.hasDropdown && item.subMenu && (
                    <div className="pointer-events-none absolute left-1/2 top-full w-[230px] -translate-x-1/2 translate-y-2 rounded-2xl border border-gray-100 bg-white p-2 opacity-0 shadow-xl shadow-black/10 transition-all duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
                      <div className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-l border-t border-gray-100 bg-white" />

                      <div className="relative z-10 flex flex-col">
                        {item.subMenu.map((subItem) => (
                          <a
                            key={subItem.label}
                            href={subItem.href}
                            className="rounded-xl px-2 py-1.5 text-[14px] font-bold uppercase text-black transition-colors hover:text-[#00754a]"
                          >
                            {subItem.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-5 lg:flex">
            <a
              href="#"
              className="flex items-center gap-1.5 text-[16px] font-extrabold text-black transition-colors hover:text-[#00754a]"
            >
              <MapPin size={22} fill="black" strokeWidth={2.4} />
              Find a store
            </a>

            <button
              type="button"
              className="h-[42px] rounded-full border border-[#006241] px-4 text-[16px] font-extrabold text-[#006241] transition-colors hover:bg-[#f1f8f5]"
            >
              Sign In
            </button>

            <button
              type="button"
              className="h-[42px] rounded-full bg-black px-4 text-[16px] font-extrabold text-white transition-colors hover:bg-gray-800"
            >
              Join Now
            </button>

            <button
              type="button"
              className="h-[42px] rounded-full bg-[#006241] px-4 text-[16px] font-extrabold text-white transition-colors hover:bg-[#004c32]"
            >
              Shop Now <span className="ml-1">→</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="relative flex h-11 w-11 items-center justify-center text-[#006241] transition-colors duration-300 hover:text-[#004c32] lg:hidden"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            <Menu
              size={31}
              strokeWidth={1.9}
              className={`absolute transition-all duration-300 ${
                isMobileMenuOpen
                  ? "rotate-90 scale-0 opacity-0"
                  : "rotate-0 scale-100 opacity-100"
              }`}
            />

            <X
              size={31}
              strokeWidth={1.9}
              className={`absolute transition-all duration-300 ${
                isMobileMenuOpen
                  ? "rotate-0 scale-100 opacity-100"
                  : "-rotate-90 scale-0 opacity-0"
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile Overlay */}
      <div
        onClick={() => setIsMobileMenuOpen(false)}
        className={`fixed left-0 top-[82px] z-40 h-[calc(100vh-82px)] w-full bg-black/25 backdrop-blur-sm transition-all duration-300 lg:hidden ${
          isMobileMenuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* Mobile Sidebar */}
      <aside
        className={`fixed right-0 top-[82px] z-50 h-[calc(100vh-82px)] w-[85%] max-w-none bg-white shadow-2xl shadow-black/20 transition-transform duration-300 ease-in-out lg:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col overflow-y-auto px-6 py-2">
          {/* Mobile Links */}
          <nav className="flex flex-col">
            {navItems.map((item) => {
              const isOpen = openMobileDropdown === item.label;

              if (item.hasDropdown && item.subMenu) {
                return (
                  <div
                    key={item.label}
                    className="py-3.5"
                  >
                    <button
                      type="button"
                      onClick={() => toggleMobileDropdown(item.label)}
                      className="flex w-full items-center justify-between text-left text-[20px] font-bold text-black transition-colors hover:text-[#00754a]"
                    >
                      <span>{item.label}</span>

                      <ChevronDown
                        size={21}
                        strokeWidth={2}
                        className={`transition-transform duration-300 ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                      />
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="flex flex-col gap-3 pt-4 pl-3">
                          {item.subMenu.map((subItem) => (
                            <a
                              key={subItem.label}
                              href={subItem.href}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="text-[16px] font-semibold text-gray-500 transition-colors hover:text-[#00754a]"
                            >
                              {subItem.label}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-3.5 text-[20px] font-bold text-black transition-colors hover:text-[#00754a]"
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Sign In / Join Now */}
          <div className="mt-6 grid w-full grid-cols-2 gap-4">
            <button
              type="button"
              className="flex h-[45px] w-full items-center justify-center rounded-full border border-[#006241] px-4 text-center text-[16px] font-extrabold text-[#006241] transition-colors hover:bg-[#f1f8f5]"
            >
              Sign In
            </button>

            <button
              type="button"
              className="flex h-[45px] w-full items-center justify-center rounded-full bg-black px-4 text-center text-[16px] font-extrabold text-white transition-colors hover:bg-gray-800"
            >
              Join Now
            </button>
          </div>

          {/* Separator */}
          <div className="my-7 h-px w-full bg-gray-200" />

          {/* Bottom Buttons */}
          <div className="flex w-full flex-col items-center gap-4">
            <button
              type="button"
              className="flex h-[45px] w-full items-center justify-center rounded-full bg-[#006241] px-4 text-center text-[16px] font-extrabold text-white transition-colors hover:bg-[#004c32]"
            >
              Shop Now <span className="ml-1">→</span>
            </button>

            <a
              href="#"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex h-[45px] w-full items-center justify-center gap-1.5 rounded-full border border-[#006241] px-4 text-center text-[16px] font-extrabold text-[#006241] transition-colors hover:bg-[#f1f8f5]"
            >
              <MapPin size={22} strokeWidth={2.4} />
              Find a store
            </a>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Header;