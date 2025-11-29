"use client";

import { useConvexAuth } from "convex/react";

import Image from "next/image";
import { useAuthActions } from "@convex-dev/auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ADVANCEMENT_CATEGORIES,
  CATEGORY_DISPLAY_NAMES,
  type AdvancementCategory,
} from "../lib/advancements";

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md p-4 border-b border-slate-200 dark:border-slate-700 flex flex-row justify-between items-center shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-3">
            <Image src="/convex.svg" alt="Convex Logo" width={32} height={32} />
            <div className="w-px h-8 bg-slate-300 dark:bg-slate-600"></div>
            <Image
              src="/nextjs-icon-light-background.svg"
              alt="Next.js Logo"
              width={32}
              height={32}
              className="dark:hidden"
            />
            <Image
              src="/nextjs-icon-dark-background.svg"
              alt="Next.js Logo"
              width={32}
              height={32}
              className="hidden dark:block"
            />
          </div>
          <h1 className="font-semibold text-slate-800 dark:text-slate-200">
            Minecraft Advancements
          </h1>
        </div>
        <SignOutButton />
      </header>
      <main className="p-8 flex flex-col gap-8">
        <Content />
      </main>
    </>
  );
}

function SignOutButton() {
  const { isAuthenticated } = useConvexAuth();
  const { signOut } = useAuthActions();
  const router = useRouter();
  return (
    <>
      {isAuthenticated && (
        <button
          className="bg-slate-600 hover:bg-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600 text-white rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer"
          onClick={() =>
            void signOut().then(() => {
              router.push("/signin");
            })
          }
        >
          Sign out
        </button>
      )}
    </>
  );
}

function Content() {
  return (
    <div className="max-w-7xl mx-auto w-full">
      <h2 className="font-bold text-2xl text-slate-800 dark:text-slate-200 mb-6">
        Advancement Categories
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(Object.keys(ADVANCEMENT_CATEGORIES) as AdvancementCategory[]).map(
          (category) => (
            <CategoryCard key={category} category={category} />
          ),
        )}
      </div>
    </div>
  );
}

function CategoryCard({ category }: { category: AdvancementCategory }) {
  const advancements = ADVANCEMENT_CATEGORIES[category];
  const totalAdvancements = advancements.length;
  const completedAdvancements = advancements.filter(
    (a) => a.percentage === 100,
  ).length;
  const overallPercentage = Math.round(
    (completedAdvancements / totalAdvancements) * 100,
  );

  return (
    <Link
      href={`/category/${category}`}
      className="relative flex flex-col gap-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 p-6 rounded-xl border border-slate-300 dark:border-slate-600 hover:border-slate-400 dark:hover:border-slate-500 shadow-sm hover:shadow-md transition-all duration-200 hover:scale-[1.02] cursor-pointer min-h-[200px] group"
    >
      <div className="absolute top-4 left-4 bg-slate-700 dark:bg-slate-600 text-white text-sm font-bold px-3 py-1 rounded-lg shadow-md z-10">
        {overallPercentage}%
      </div>
      <div className="w-full h-32 bg-slate-200 dark:bg-slate-700 rounded-lg mb-2 flex items-center justify-center overflow-hidden">
        <Image
          src="/convex.svg"
          alt={CATEGORY_DISPLAY_NAMES[category]}
          width={64}
          height={64}
          className="opacity-60"
        />
      </div>
      <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-slate-100 transition-colors">
        {CATEGORY_DISPLAY_NAMES[category]}
      </h3>
      <p className="text-sm text-slate-600 dark:text-slate-400 flex-1">
        {totalAdvancements} advancement{totalAdvancements !== 1 ? "s" : ""}
      </p>
    </Link>
  );
}
