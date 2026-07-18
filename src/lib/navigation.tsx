"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type TabId = "hero" | "about" | "skills" | "projects" | "experience" | "certifications";

interface NavContextType {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
}

const NavContext = createContext<NavContextType>({
  activeTab: "hero",
  setActiveTab: () => {},
});

export function NavProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTab] = useState<TabId>("hero");
  return (
    <NavContext.Provider value={{ activeTab, setActiveTab }}>
      {children}
    </NavContext.Provider>
  );
}

export function useNav() {
  return useContext(NavContext);
}
