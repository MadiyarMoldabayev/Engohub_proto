import { AppSkeleton } from "@/lib/components";

export default function PublicationsListSkeleton() {
  return (
    <section className="py-24 bg-white dark:bg-gray-950 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <AppSkeleton width={320} height={36} />
          <AppSkeleton width={520} height={20} style={{ marginTop: 16 }} />
        </div>

        <div className="mt-16 space-y-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-100 dark:border-gray-700 p-6 transition-colors duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <AppSkeleton width={80} height={24} borderRadius={999} />
                    <AppSkeleton width={60} height={16} />
                  </div>

                  <AppSkeleton width="70%" height={22} style={{ marginBottom: 10 }} />
                  <AppSkeleton count={2} height={14} style={{ marginBottom: 6 }} />
                  <AppSkeleton width="85%" height={14} style={{ marginBottom: 12 }} />

                  <div className="flex items-center gap-4 mt-4">
                    <AppSkeleton width={120} height={16} />
                    <AppSkeleton width={100} height={16} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
