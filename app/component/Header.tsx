
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Menu,
  X,
  UserRound,
  FileCheck,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Problem", href: "#problem" },
  { name: "Why Choose Us", href: "#why-us" },
  { name: "How It Works", href: "#how-it-works" },
  { name: "Privacy", href: "#privacy" },
];

type HeaderProps = {
  isLoggedIn?: boolean;
  onProfileClick?: () => void;
};

export default function Header({
  isLoggedIn = false,
  onProfileClick,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const toggleMenu = () => setMenuOpen((current) => !current);

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        closeMenu();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) closeMenu();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [closeMenu, menuOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-[60] w-full border-b border-border bg-background"
    >
      <div className="mx-auto flex min-h-[82px] max-w-[1400px] items-center justify-between px-5 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="group flex shrink-0 items-center gap-2.5"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white shadow-md transition-transform duration-300 group-hover:scale-105">
            <FileCheck size={24} strokeWidth={1.8} />
          </div>

          <span className="text-xl font-extrabold tracking-tight text-text-primary sm:text-2xl">
            Resume<span className="text-primary">Wise</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        {!isLoggedIn && (
          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="group relative rounded-lg px-3 py-2.5 text-[15px] font-semibold text-text-secondary transition-colors duration-200 hover:bg-secondary hover:text-primary lg:px-4 lg:text-base"
              >
                {link.name}

                <span className="absolute bottom-1 left-4 right-4 h-0.5 origin-left scale-x-0 rounded-full bg-primary transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>
        )}

        {/* Desktop Authentication / Profile */}
        <div className="hidden items-center gap-4 lg:flex">
          {isLoggedIn ? (
            <button
              type="button"
              onClick={onProfileClick}
              aria-haspopup="dialog"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-primary px-5 py-2.5 text-base font-semibold text-black transition-all duration-200 hover:bg-secondary"
            >
              <UserRound size={19} />
              Profile
            </button>
          ) : (
            <>
              <Link
                href="/login"
                className="inline-flex items-center justify-center rounded-xl border-2 border-primary px-5 py-2.5 text-base font-semibold text-primary transition-all duration-200 hover:bg-secondary"
              >
                Login
              </Link>

              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-primary bg-primary px-5 py-2.5 text-base font-semibold !text-white shadow-sm transition-all duration-200 hover:border-primary-hover hover:bg-primary-hover"
              >
                Get Started
                <ArrowRight size={18} />
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        {!isLoggedIn && (
          <button
            type="button"
            onClick={toggleMenu}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-border text-text-primary transition-colors hover:border-primary hover:bg-secondary hover:text-primary lg:hidden"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        )}

        {/* Mobile Profile */}
        {isLoggedIn && (
          <button
            type="button"
            onClick={onProfileClick}
            aria-label="View profile"
            aria-haspopup="dialog"
            className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-primary text-primary transition-colors hover:bg-secondary lg:hidden"
          >
            <UserRound size={21} />
          </button>
        )}
      </div>

      {/* Mobile Navigation - Guest Only */}
      {!isLoggedIn && menuOpen && (
        <div
          id="mobile-navigation"
          className="fixed left-0 right-0 top-[82px] z-[60] max-h-[calc(100dvh-82px)] overflow-y-auto border-b border-border bg-background shadow-lg lg:hidden"
        >
          <div className="mx-auto max-w-[1400px] border-t border-border px-5 py-5 sm:px-8">

            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={closeMenu}
                  className="rounded-lg px-4 py-3.5 text-base font-semibold text-text-secondary transition-colors hover:bg-secondary hover:text-primary"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Mobile Authentication Buttons */}
            <div className="mt-4 flex flex-col gap-3 border-t border-border pt-5">
              <Link
                href="/login"
                onClick={closeMenu}
                className="inline-flex w-full items-center justify-center rounded-xl border-2 border-primary px-4 py-3 text-base font-semibold text-primary transition-all duration-200 hover:bg-secondary"
              >
                Login
              </Link>

              <Link
                href="/signup"
                onClick={closeMenu}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-primary bg-primary px-4 py-3 text-base font-bold !text-white transition-all duration-200 hover:border-primary-hover hover:bg-primary-hover"
              >
                Get Started
                <ArrowRight size={17} />
              </Link>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}
