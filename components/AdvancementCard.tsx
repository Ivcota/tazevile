import Image from "next/image";
import Link from "next/link";

export interface Advancement {
  id: string;
  title: string;
  description: string;
  percentage: number;
  imageSrc: string;
  imageAlt: string;
  imageDarkSrc?: string;
  additionalContent?: React.ReactNode;
}

interface AdvancementCardProps {
  advancement: Advancement;
  isStandalone?: boolean;
  onClick?: (e: React.MouseEvent) => void;
}

export function AdvancementCard({
  advancement,
  isStandalone = false,
  onClick,
}: AdvancementCardProps) {
  const isComplete = advancement.percentage === 100;
  const borderColorClass = isComplete
    ? "border-green-500 dark:border-green-400 hover:border-green-600 dark:hover:border-green-300"
    : "border-slate-300 dark:border-slate-600 hover:border-slate-400 dark:hover:border-slate-500";

  const cardContent = (
    <>
      <div className="w-32 h-32 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
        {advancement.imageDarkSrc ? (
          <>
            <Image
              src={advancement.imageSrc}
              alt={advancement.imageAlt}
              width={64}
              height={64}
              className="opacity-60 dark:hidden"
            />
            <Image
              src={advancement.imageDarkSrc}
              alt={advancement.imageAlt}
              width={64}
              height={64}
              className="opacity-60 hidden dark:block"
            />
          </>
        ) : (
          <Image
            src={advancement.imageSrc}
            alt={advancement.imageAlt}
            width={64}
            height={64}
            className="opacity-60"
          />
        )}
      </div>
      <div className="flex flex-col gap-2 flex-1 min-w-0">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-slate-100 transition-colors">
          {advancement.title}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {advancement.description}
        </p>
        {advancement.additionalContent}
      </div>
    </>
  );

  const cardClassName = `relative flex flex-row gap-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 p-6 rounded-xl border ${borderColorClass} shadow-sm hover:shadow-md transition-all duration-200 ${
    isStandalone ? "" : "hover:scale-[1.02] cursor-pointer"
  } min-h-[200px] group`;

  if (isStandalone) {
    return <div className={cardClassName}>{cardContent}</div>;
  }

  return (
    <Link href={`/advancement/${advancement.id}`} className={cardClassName}>
      {cardContent}
    </Link>
  );
}

