"use client";

import { useState } from "react";
import { Menu, X, Activity } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { APP_LOGIN_URL, APP_SIGNUP_URL, NAV_LINKS, SITE_NAME } from "@/lib/constants";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-canvas/70 backdrop-blur-xl">
      <Container>
        <nav className="flex h-16 items-center justify-between lg:h-20">
          <a href="#home" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-indigo-500 to-violet-600">
              <Activity className="h-5 w-5 text-white" strokeWidth={2.25} />
            </span>
            <span className="text-lg font-bold tracking-tight text-white">
              {SITE_NAME}
            </span>
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <Button href={APP_LOGIN_URL} variant="ghost">
              Login
            </Button>
            <Button href={APP_SIGNUP_URL} variant="primary">
              Get Started
            </Button>
          </div>

          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-white lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>
      </Container>

      {open && (
        <div className="border-t border-white/10 bg-canvas/95 backdrop-blur-xl lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-4">
              <Button href={APP_LOGIN_URL} variant="outline" className="w-full">
                Login
              </Button>
              <Button href={APP_SIGNUP_URL} variant="primary" className="w-full">
                Get Started
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
