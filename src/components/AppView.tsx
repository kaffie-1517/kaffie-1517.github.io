"use client";

import type { AppId } from "@/content";
import { AboutApp } from "./apps/AboutApp";
import { BlogApp } from "./apps/BlogApp";
import { ExperienceApp } from "./apps/ExperienceApp";
import { MailApp } from "./apps/MailApp";
import { ProjectsApp } from "./apps/ProjectsApp";
import { TerminalApp } from "./apps/TerminalApp";

export function AppView({ id, openApp }: { id: AppId; openApp: (id: AppId) => void }) {
  switch (id) {
    case "about":
      return <AboutApp />;
    case "projects":
      return <ProjectsApp />;
    case "blog":
      return <BlogApp openApp={openApp} />;
    case "experience":
      return <ExperienceApp />;
    case "terminal":
      return <TerminalApp openApp={openApp} />;
    case "mail":
      return <MailApp />;
  }
}
