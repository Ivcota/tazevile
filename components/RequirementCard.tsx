"use client";

import Image from "next/image";
import { useState } from "react";

export interface Requirement {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  imageDarkSrc?: string;
  completed?: boolean;
}

interface RequirementCardProps {
  requirement: Requirement;
  onToggle?: (id: string, completed: boolean) => void;
}

export function RequirementCard({
  requirement,
  onToggle,
}: RequirementCardProps) {
  const [completed, setCompleted] = useState(requirement.completed ?? false);

  const handleToggle = () => {
    const newCompleted = !completed;
    setCompleted(newCompleted);
    onToggle?.(requirement.id, newCompleted);
  };

  return (
    <div
      className={`flex items-center gap-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 p-4 rounded-xl border ${
        completed
          ? "border-green-500 dark:border-green-600 bg-green-50 dark:bg-green-900/20"
          : "border-slate-300 dark:border-slate-600"
      } shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer`}
      onClick={handleToggle}
    >
      <div className="flex-shrink-0">
        <input
          type="checkbox"
          checked={completed}
          onChange={handleToggle}
          onClick={(e) => e.stopPropagation()}
          className="w-5 h-5 rounded border-slate-300 dark:border-slate-600 text-green-600 focus:ring-green-500 focus:ring-2 cursor-pointer"
        />
      </div>
      <div className="flex-shrink-0 w-16 h-16 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center overflow-hidden">
        {requirement.imageDarkSrc ? (
          <>
            <Image
              src={requirement.imageSrc}
              alt={requirement.imageAlt}
              width={48}
              height={48}
              className="opacity-60 dark:hidden"
            />
            <Image
              src={requirement.imageDarkSrc}
              alt={requirement.imageAlt}
              width={48}
              height={48}
              className="opacity-60 hidden dark:block"
            />
          </>
        ) : (
          <Image
            src={requirement.imageSrc}
            alt={requirement.imageAlt}
            width={48}
            height={48}
            className="opacity-60"
          />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <h4
          className={`font-semibold text-slate-800 dark:text-slate-200 ${
            completed ? "line-through text-slate-500 dark:text-slate-400" : ""
          }`}
        >
          {requirement.title}
        </h4>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          {requirement.description}
        </p>
      </div>
    </div>
  );
}

