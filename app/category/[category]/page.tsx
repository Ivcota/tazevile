"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { AdvancementCard } from "../../../components/AdvancementCard";
import {
  ADVANCEMENT_CATEGORIES,
  CATEGORY_DISPLAY_NAMES,
  type AdvancementCategory,
} from "../../../lib/advancements";

export default function CategoryPage() {
  const params = useParams();
  const category = params.category as AdvancementCategory;
  const advancements = ADVANCEMENT_CATEGORIES[category];

  if (!advancements) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">
            Category not found
          </h1>
          <Link
            href="/"
            className="text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 underline"
          >
            ← Back to categories
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="p-8 pb-4">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/"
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
            Back to categories
          </Link>
          <h1 className="font-bold text-3xl text-slate-800 dark:text-slate-200 mb-2">
            {CATEGORY_DISPLAY_NAMES[category]}
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            {advancements.length} advancement{advancements.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>
      <div className="flex-1 overflow-hidden">
        <div className="h-full max-w-7xl mx-auto px-8 pb-8">
          <div className="flex flex-col items-center gap-6">
            {advancements.map((advancement) => (
              <div key={advancement.id} className="w-[75vw]">
                <AdvancementCard advancement={advancement} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

