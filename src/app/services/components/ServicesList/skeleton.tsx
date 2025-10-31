"use client";

import AppSkeleton from "@/lib/components/AppSkeleton";

export default function ServicesListSkeleton() {
  return (
    <section className="bg-gray-50 dark:bg-gray-950 py-24 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <AppSkeleton count={1} height={40} className="mb-4" />
          <AppSkeleton count={1} height={20} width={220} className="mx-auto" />
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-100 dark:border-gray-700 transition-colors duration-300"
            >
              <AppSkeleton height={24} width={180} className="mb-3" />
              <AppSkeleton count={2} height={14} className="mb-3" />
              <div className="flex items-center justify-between">
                <AppSkeleton height={20} width={100} />
                <AppSkeleton height={20} width={80} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
