"use client";

import { useEffect, useState } from "react";
import type { PostMeta } from "@/lib/post-utils";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { InitialLoader } from "./InitialLoader";
import { SmoothScroll } from "./SmoothScroll";
import { SearchDialog } from "@/components/widgets/SearchDialog";
import { ChatWidget } from "@/components/widgets/ChatWidget";

interface AppShellProps {
  children: React.ReactNode;
  posts: PostMeta[];
}

export function AppShell({ children, posts }: AppShellProps) {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Lewati ke konten
      </a>
      <InitialLoader />
      <SmoothScroll />
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      {children}
      <Footer />
      <SearchDialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        posts={posts}
      />
      <ChatWidget />
    </>
  );
}
