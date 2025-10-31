"use client";

import AppSkeleton from "@/lib/components/AppSkeleton";

export default function AboutTeamSkeleton() {
  return (
    <div className="py-24 sm:py-32 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <AppSkeleton height={20} width={120} className="mx-auto mb-4" />
          <AppSkeleton height={30} width={300} className="mx-auto mb-4" />
          <AppSkeleton count={2} height={18} width={400} className="mx-auto" />
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-10 text-center">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col items-center bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 border border-gray-100 dark:border-gray-700 transition-colors duration-300"
            >
              <div className="w-32 h-32 bg-gray-200 dark:bg-gray-700 rounded-full mb-6 flex items-center justify-center">
                <AppSkeleton circle height={64} width={64} />
              </div>
              <AppSkeleton height={20} width={140} className="mb-2" />
              <AppSkeleton height={16} width={100} className="mb-2" />
              <AppSkeleton height={14} width={180} className="mb-1" />
              <AppSkeleton height={14} width={160} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
