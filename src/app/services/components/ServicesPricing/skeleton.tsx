"use client";

import AppSkeleton from "@/lib/components/AppSkeleton";

export default function ServicesPricingSkeleton() {
  return (
    <section className="py-24 bg-white dark:bg-gray-950 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <AppSkeleton count={1} height={40} className="mb-4" />
          <AppSkeleton count={2} height={20} />
        </div>

        <div className="grid gap-10 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-100 dark:border-gray-700 transition-colors duration-300"
            >
              <AppSkeleton height={30} width={30} className="mx-auto mb-4" />
              <AppSkeleton height={24} width={140} className="mx-auto mb-2" />
              <AppSkeleton height={20} width={100} className="mx-auto mb-4" />
              <AppSkeleton count={3} height={14} className="mb-2" />
              <AppSkeleton count={2} height={14} width={180} className="mx-auto mt-4" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
