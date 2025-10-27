"use client";

import AppSkeleton from "@/shared/components/AppSkeleton";

export default function ResourcesSectionSkeleton() {
  return (
    <div className="py-24 sm:py-32 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <AppSkeleton height={20} width={180} className="mx-auto mb-3" />
          <AppSkeleton height={34} width={260} className="mx-auto mb-4" />
          <AppSkeleton count={2} height={16} width={420} className="mx-auto" />
        </div>

        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-lg shadow-sm p-6 border border-gray-100 flex flex-col"
              >
                <div className="flex items-center gap-x-4 text-xs mb-4">
                  <AppSkeleton height={20} width={60} borderRadius={12} />
                </div>

                <div className="flex items-center gap-x-3 mb-4">
                  <AppSkeleton circle height={24} width={24} />
                  <AppSkeleton height={18} width={180} />
                </div>

                <AppSkeleton count={3} height={14} className="mb-4" />

                <AppSkeleton height={28} width={100} borderRadius={6} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex justify-center">
          <AppSkeleton height={44} width={220} borderRadius={8} />
        </div>
      </div>
    </div>
  );
}
