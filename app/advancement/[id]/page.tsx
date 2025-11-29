"use client";

import { useParams, useRouter } from "next/navigation";
import { type Advancement } from "../../../components/AdvancementCard";
import { RequirementCard, type Requirement } from "../../../components/RequirementCard";
import Link from "next/link";
import { useState, useMemo } from "react";
import { ADVANCEMENT_CATEGORIES, type AdvancementCategory } from "../../../lib/advancements";

// This would typically come from your database or API
// For now, we'll define them here
const ADVANCEMENTS: Record<string, Advancement> = {
  "getting-started": {
    id: "getting-started",
    title: "Getting Started",
    description:
      "This app can generate random numbers and store them in your Convex database. Explore the cards below to get started!",
    percentage: 75,
    imageSrc: "/convex.svg",
    imageAlt: "Getting Started",
  },
  "number-generator": {
    id: "number-generator",
    title: "Number Generator",
    description:
      "Click to generate a new number. Data syncs automatically across all open windows!",
    percentage: 50,
    imageSrc: "/nextjs-icon-light-background.svg",
    imageDarkSrc: "/nextjs-icon-dark-background.svg",
    imageAlt: "Number Generator",
  },
  "making-changes": {
    id: "making-changes",
    title: "Making Changes",
    description: "",
    percentage: 90,
    imageSrc: "/convex.svg",
    imageAlt: "Making Changes",
    additionalContent: (
      <div className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-400">
        <p>
          Edit{" "}
          <code className="text-xs font-semibold font-mono bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-1.5 py-0.5 rounded border border-slate-300 dark:border-slate-600">
            convex/myFunctions.ts
          </code>{" "}
          to change the backend.
        </p>
        <p>
          Edit{" "}
          <code className="text-xs font-semibold font-mono bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-1.5 py-0.5 rounded border border-slate-300 dark:border-slate-600">
            app/page.tsx
          </code>{" "}
          to change the frontend.
        </p>
      </div>
    ),
  },
  "server-route": {
    id: "server-route",
    title: "Server Route",
    description:
      "See an example of loading data in a server component. Click to navigate to the /server route.",
    percentage: 60,
    imageSrc: "/nextjs-icon-light-background.svg",
    imageDarkSrc: "/nextjs-icon-dark-background.svg",
    imageAlt: "Server Route",
  },
  "convex-docs": {
    id: "convex-docs",
    title: "Convex docs",
    description:
      "Read comprehensive documentation for all Convex features.",
    percentage: 30,
    imageSrc: "/convex.svg",
    imageAlt: "Convex docs",
  },
  "stack-articles": {
    id: "stack-articles",
    title: "Stack articles",
    description:
      "Learn about best practices, use cases, and more from a growing collection of articles, videos, and walkthroughs.",
    percentage: 65,
    imageSrc: "/convex.svg",
    imageAlt: "Stack articles",
  },
  templates: {
    id: "templates",
    title: "Templates",
    description:
      "Browse our collection of templates to get started quickly.",
    percentage: 40,
    imageSrc: "/convex.svg",
    imageAlt: "Templates",
  },
  discord: {
    id: "discord",
    title: "Discord",
    description:
      "Join our developer community to ask questions, trade tips & tricks, and show off your projects.",
    percentage: 80,
    imageSrc: "/convex.svg",
    imageAlt: "Discord",
  },
};

// Requirements for each advancement
const ADVANCEMENT_REQUIREMENTS: Record<string, Requirement[]> = {
  "minecraft-stone-age": [
    {
      id: "craft-wooden-pickaxe",
      title: "Craft a Wooden Pickaxe",
      description: "Create a wooden pickaxe using sticks and wooden planks",
      imageSrc: "/convex.svg",
      imageAlt: "Wooden Pickaxe",
      completed: true,
    },
    {
      id: "mine-cobblestone",
      title: "Mine Cobblestone",
      description: "Use your pickaxe to mine at least 10 cobblestone blocks",
      imageSrc: "/convex.svg",
      imageAlt: "Cobblestone",
      completed: false,
    },
    {
      id: "craft-stone-pickaxe",
      title: "Craft a Stone Pickaxe",
      description: "Upgrade to a stone pickaxe using cobblestone and sticks",
      imageSrc: "/convex.svg",
      imageAlt: "Stone Pickaxe",
      completed: false,
    },
  ],
  "getting-started": [
    {
      id: "stones",
      title: "Stones",
      description: "Collect 10 stones from the riverbed",
      imageSrc: "/convex.svg",
      imageAlt: "Stones",
      completed: false,
    },
    {
      id: "wood",
      title: "Wood",
      description: "Gather 5 pieces of wood from the forest",
      imageSrc: "/convex.svg",
      imageAlt: "Wood",
      completed: false,
    },
    {
      id: "water",
      title: "Water",
      description: "Fill a container with fresh water",
      imageSrc: "/convex.svg",
      imageAlt: "Water",
      completed: true,
    },
  ],
  "number-generator": [
    {
      id: "code-setup",
      title: "Code Setup",
      description: "Initialize the number generator function",
      imageSrc: "/nextjs-icon-light-background.svg",
      imageDarkSrc: "/nextjs-icon-dark-background.svg",
      imageAlt: "Code Setup",
      completed: true,
    },
    {
      id: "database",
      title: "Database",
      description: "Configure the database schema",
      imageSrc: "/nextjs-icon-light-background.svg",
      imageDarkSrc: "/nextjs-icon-dark-background.svg",
      imageAlt: "Database",
      completed: false,
    },
  ],
  "making-changes": [
    {
      id: "edit-backend",
      title: "Edit Backend",
      description: "Modify convex/myFunctions.ts",
      imageSrc: "/convex.svg",
      imageAlt: "Edit Backend",
      completed: true,
    },
    {
      id: "edit-frontend",
      title: "Edit Frontend",
      description: "Modify app/page.tsx",
      imageSrc: "/convex.svg",
      imageAlt: "Edit Frontend",
      completed: false,
    },
  ],
  "server-route": [
    {
      id: "create-route",
      title: "Create Route",
      description: "Set up the server route handler",
      imageSrc: "/nextjs-icon-light-background.svg",
      imageDarkSrc: "/nextjs-icon-dark-background.svg",
      imageAlt: "Create Route",
      completed: true,
    },
  ],
  "convex-docs": [
    {
      id: "read-basics",
      title: "Read Basics",
      description: "Complete the getting started guide",
      imageSrc: "/convex.svg",
      imageAlt: "Read Basics",
      completed: false,
    },
    {
      id: "read-advanced",
      title: "Read Advanced",
      description: "Study advanced patterns and best practices",
      imageSrc: "/convex.svg",
      imageAlt: "Read Advanced",
      completed: false,
    },
  ],
  "stack-articles": [
    {
      id: "article-1",
      title: "Article 1",
      description: "Read the first recommended article",
      imageSrc: "/convex.svg",
      imageAlt: "Article 1",
      completed: false,
    },
  ],
  templates: [
    {
      id: "browse-templates",
      title: "Browse Templates",
      description: "Explore available template options",
      imageSrc: "/convex.svg",
      imageAlt: "Browse Templates",
      completed: false,
    },
  ],
  discord: [
    {
      id: "join-server",
      title: "Join Server",
      description: "Join the Discord community server",
      imageSrc: "/convex.svg",
      imageAlt: "Join Server",
      completed: true,
    },
    {
      id: "introduce-yourself",
      title: "Introduce Yourself",
      description: "Post an introduction in the welcome channel",
      imageSrc: "/convex.svg",
      imageAlt: "Introduce Yourself",
      completed: false,
    },
  ],
};

// Helper function to find advancement by ID across all categories
function findAdvancementById(id: string): Advancement | null {
  // First check the real advancement data from categories
  for (const advancements of Object.values(ADVANCEMENT_CATEGORIES)) {
    const found = advancements.find((adv) => adv.id === id);
    if (found) {
      return found;
    }
  }
  // Fall back to hardcoded ADVANCEMENTS
  return ADVANCEMENTS[id] || null;
}

// Helper function to find category from advancement ID
function findCategoryFromId(id: string): AdvancementCategory | null {
  for (const [category, advancements] of Object.entries(ADVANCEMENT_CATEGORIES)) {
    if (advancements.some((adv) => adv.id === id)) {
      return category as AdvancementCategory;
    }
  }
  // Try to extract category from ID pattern (e.g., "minecraft-stone-age" -> "minecraft")
  const categoryMatch = id.match(/^([^-]+)-/);
  if (categoryMatch) {
    const potentialCategory = categoryMatch[1] as AdvancementCategory;
    if (potentialCategory in ADVANCEMENT_CATEGORIES) {
      return potentialCategory;
    }
  }
  return null;
}

export default function AdvancementPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const advancement = findAdvancementById(id);
  const requirements = ADVANCEMENT_REQUIREMENTS[id] || [];
  const [requirementStates, setRequirementStates] = useState<Record<string, boolean>>(
    () => {
      const states: Record<string, boolean> = {};
      requirements.forEach((req) => {
        states[req.id] = req.completed ?? false;
      });
      return states;
    }
  );

  const category = useMemo(() => findCategoryFromId(id), [id]);

  const handleRequirementToggle = (requirementId: string, completed: boolean) => {
    setRequirementStates((prev) => ({
      ...prev,
      [requirementId]: completed,
    }));
  };

  const requirementsWithState = useMemo(
    () =>
      requirements.map((req) => ({
        ...req,
        completed: requirementStates[req.id] ?? req.completed ?? false,
      })),
    [requirements, requirementStates]
  );

  const allRequirementsComplete = useMemo(
    () =>
      requirementsWithState.length > 0 &&
      requirementsWithState.every((req) => req.completed),
    [requirementsWithState]
  );

  const handleDone = () => {
    if (allRequirementsComplete && category) {
      router.push(`/category/${category}`);
    } else if (allRequirementsComplete) {
      router.push("/");
    }
  };

  if (!advancement) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">
            Advancement not found
          </h1>
          <Link
            href="/"
            className="text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 underline"
          >
            ← Back to home
          </Link>
        </div>
      </div>
    );
  }

  const isComplete = advancement.percentage === 100;
  const borderColorClass = isComplete
    ? "border-green-500 dark:border-green-400"
    : "border-slate-300 dark:border-slate-600";

  return (
    <div className="min-h-screen flex flex-col">
      <div className="p-8">
        <div className="max-w-4xl mx-auto">
          <Link
            href={category ? `/category/${category}` : "/"}
            className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 mb-6 transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to {category ? "category" : "advancements"}
          </Link>

          {/* Single Card with Title, Description, Checklist, and Done Button */}
          <div
            className={`relative flex flex-col bg-slate-100 dark:bg-slate-800 p-6 rounded-xl border ${borderColorClass} shadow-sm min-h-[400px]`}
          >
            {/* Title and Description */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-2">
                {advancement.title}
              </h1>
              {advancement.description && (
                <p className="text-slate-600 dark:text-slate-400">
                  {advancement.description}
                </p>
              )}
            </div>

            {/* Checklist Items */}
            <div className="flex-1 mb-6">
              {requirementsWithState.length > 0 ? (
                <div className="space-y-3">
                  {requirementsWithState.map((requirement) => (
                    <RequirementCard
                      key={requirement.id}
                      requirement={requirement}
                      onToggle={handleRequirementToggle}
                    />
                  ))}
                </div>
              ) : (
                <p className="text-slate-600 dark:text-slate-400 text-center py-8">
                  No requirements available for this advancement.
                </p>
              )}
            </div>

            {/* Footer with Done Button */}
            <div className="flex justify-end pt-4 border-t border-slate-300 dark:border-slate-600">
              <button
                onClick={handleDone}
                disabled={!allRequirementsComplete}
                className={`px-6 py-2 rounded-lg font-medium transition-all duration-200 ${
                  allRequirementsComplete
                    ? "bg-green-600 hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600 text-white shadow-sm hover:shadow-md cursor-pointer"
                    : "bg-slate-300 dark:bg-slate-600 text-slate-500 dark:text-slate-400 cursor-not-allowed"
                }`}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

