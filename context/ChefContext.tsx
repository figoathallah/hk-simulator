"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

export type Gender = "male" | "female" | "nb";
export type Team = "red" | "blue" | "black";
export type Station = "apps" | "fish" | "meat" | "garnish" | "dessert";

export interface Chef {
  id: string;
  name: string;
  nickname: string;
  avatar?: string;
  gender: Gender;
  pronouns: {
    sub: string;
    obj: string;
    pos: string;
  };
  team: Team;
  station: Station;
  mistakes: number;
  highlights: number;
  eliminated: boolean;
  logs: string[];
}

interface ChefContextType {
  chefs: Chef[];
  setChefs: React.Dispatch<React.SetStateAction<Chef[]>>;
  reset: () => void;
}

const chefContext = createContext<ChefContextType | null>(null);

export const chefProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const defaultChefs: Chef[] = Array.from({ length: 20 }, (_, i) => ({
    id: `chef-${i}`,
    name: `${i + 1}`,
    nickname: `Chef ${i + 1}`,
    gender: "nb",
    pronouns: {
      sub: "they",
      obj: "them",
      pos: "their",
    },
    team: i < 10 ? "blue" : "red",
    station: "apps",
    mistakes: 0,
    highlights: 0,
    eliminated: false,
    logs: [],
  }));
  const [chefs, setChefs] = useState<Chef[]>(() => {
    if (typeof window === "undefined") return defaultChefs;
    const stored = localStorage.getItem("hk_chefs");
    return stored ? JSON.parse(stored) : defaultChefs;
  });

  useEffect(() => {
    localStorage.setItem("hk_chefs", JSON.stringify(chefs));
  }, [chefs]);

  const reset = () => setChefs(defaultChefs);
  return (
    <chefContext.Provider value={{ chefs, setChefs, reset }}>
      {children}
    </chefContext.Provider>
  );
};

export const useChefs = () => {
  const ctx = useContext(chefContext);
  if (!ctx) throw new Error("useChefs not in contextProvider");
  return ctx;
};
