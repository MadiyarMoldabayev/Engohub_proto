"use client";

import AppSkeleton from "@/lib/components/AppSkeleton";

export default function ServicesSectionSkeleton() {
  return (
    <div className="py-24 sm:py-32 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <AppSkeleton height={20} width={120} className="mx-auto mb-3" />
          <AppSkeleton height={32} width={260} className="mx-auto mb-4" />
          <AppSkeleton count={2} height={16} width={420} className="mx-auto" />
        </div>

        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-100 dark:border-gray-700 flex flex-col justify-between transition-colors duration-300"
              >
                <div className="text-center mb-6">
                  <AppSkeleton circle height={40} width={40} className="mx-auto mb-4" />
                  <AppSkeleton height={22} width={140} className="mx-auto mb-2" />
                  <AppSkeleton height={20} width={100} className="mx-auto mb-2" />
                  <AppSkeleton height={14} width={180} className="mx-auto" />
                </div>

                <ul className="mt-4 space-y-2">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <AppSkeleton circle height={14} width={14} />
                      <AppSkeleton height={14} width="80%" />
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <AppSkeleton height={42} width="100%" borderRadius={8} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex justify-center">
          <AppSkeleton height={44} width={200} borderRadius={8} />
        </div>
      </div>
    </div>
  );
}
