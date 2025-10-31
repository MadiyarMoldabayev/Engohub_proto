"use client";

import AppSkeleton from "@/lib/components/AppSkeleton";

export default function TrainingsMasterClassesSkeleton() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <AppSkeleton height={36} width={280} className="mx-auto mb-4" />
          <AppSkeleton count={2} height={18} width={400} className="mx-auto" />
        </div>

        <div className="grid gap-12 sm:grid-cols-2">
          {Array.from({ length: 2 }).map((_, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 border border-gray-100 dark:border-gray-700 transition-colors duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <AppSkeleton circle height={24} width={24} />
                <AppSkeleton height={20} width={100} />
              </div>

              <AppSkeleton height={24} width={220} className="mb-3" />
              <AppSkeleton count={2} height={16} className="mb-4" />

              <div className="space-y-2 mb-6">
                <AppSkeleton height={14} width={180} />
                <AppSkeleton height={14} width={160} />
                <AppSkeleton height={14} width={150} />
              </div>

              <div className="mb-6">
                <AppSkeleton height={18} width={120} className="mb-3" />
                <AppSkeleton count={4} height={14} width={180} />
              </div>

              <AppSkeleton height={44} width="100%" borderRadius={8} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
