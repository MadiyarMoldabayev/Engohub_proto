"use client";

import AppSkeleton from "@/shared/components/AppSkeleton";

export default function ResourcesSectionSkeleton() {
  return (
    <div className="min-h-screen bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <AppSkeleton height={40} width={280} className="mx-auto mb-4" />
          <AppSkeleton height={18} width={380} className="mx-auto" />
        </div>

        <div className="bg-gray-50 p-8 rounded-lg shadow mb-12">
          <AppSkeleton height={40} width="100%" className="mb-4" />
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <AppSkeleton key={i} height={36} width="100%" />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-md p-6">
              <AppSkeleton height={24} width={120} className="mb-2" />
              <AppSkeleton height={18} width={200} className="mb-2" />
              <AppSkeleton count={2} height={14} className="mb-4" />
              <AppSkeleton height={32} width="100%" borderRadius={6} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
