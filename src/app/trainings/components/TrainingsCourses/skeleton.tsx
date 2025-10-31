"use client";

import AppSkeleton from "@/lib/components/AppSkeleton";

export default function TrainingsCoursesSkeleton() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <AppSkeleton height={36} width={320} className="mx-auto mb-4" />
          <AppSkeleton height={18} width={420} className="mx-auto" />
        </div>

        <div className="mt-16 grid gap-12 sm:grid-cols-2">
          {Array.from({ length: 2 }).map((_, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-0 border border-gray-100 dark:border-gray-700 transition-colors duration-300"
            >
              {/* Верхняя полоса */}
              <div className="bg-gray-100 dark:bg-gray-700 text-transparent px-4 py-2 rounded-t-lg text-center text-sm font-medium">
                <AppSkeleton height={16} width={140} className="mx-auto" />
              </div>

              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <AppSkeleton height={28} width={110} />
                  <AppSkeleton height={28} width={120} />
                </div>

                <AppSkeleton height={24} width={260} className="mb-3" />
                <AppSkeleton count={2} height={14} className="mb-6" />

                <div className="grid grid-cols-2 gap-4 mb-6">
                  {Array.from({ length: 4 }).map((_, j) => (
                    <div key={j} className="flex items-center gap-2">
                      <AppSkeleton circle height={16} width={16} />
                      <AppSkeleton height={14} width={120} />
                    </div>
                  ))}
                </div>

                <AppSkeleton height={18} width={170} className="mb-3" />
                <div className="space-y-2 mb-6">
                  {Array.from({ length: 4 }).map((_, k) => (
                    <div key={k} className="flex items-start gap-2">
                      <AppSkeleton circle height={16} width={16} className="mt-0.5" />
                      <AppSkeleton height={14} width={220} />
                    </div>
                  ))}
                </div>

                {/* Кнопка */}
                <AppSkeleton height={44} width="100%" borderRadius={8} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
