"use client";

import { useEffect, useState } from "react";
import BookLink from "./BookLink";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`} id="nav">
      <div className="nav-inner">
        <div className="nav-brand">
          <img src="/logo-wordmark.svg" alt="الريال الأول" />
          <span className="dot" />
        </div>
        <div className="nav-links">
          <a href="#book">الكتاب</a>
          <a href="#templates">النماذج</a>
          <a href="#author">المؤلف</a>
          <a href="#contact">تواصل</a>
        </div>
        <BookLink className="nav-cta" />
      </div>
    </nav>
  );
}
