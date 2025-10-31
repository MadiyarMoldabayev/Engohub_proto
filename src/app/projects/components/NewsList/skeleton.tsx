import { AppSkeleton } from "@/lib/components";

export default function NewsListSkeleton() {
  return (
    <section className="bg-gray-50 dark:bg-gray-950 py-24 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <AppSkeleton width={320} height={36} />
          <AppSkeleton width={520} height={20} style={{ marginTop: 16 }} />
        </div>

        <div className="mt-16 grid gap-10 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden border border-gray-100 dark:border-gray-700 transition-colors duration-300"
            >
              <div className="w-full">
                <AppSkeleton height={192} />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <AppSkeleton width={100} height={24} borderRadius={999} />
                  <AppSkeleton width={80} height={16} />
                </div>

                <AppSkeleton width="70%" height={22} style={{ marginBottom: 12 }} />

                <AppSkeleton count={2} height={14} style={{ marginBottom: 6 }} />
                <AppSkeleton width="85%" height={14} style={{ marginBottom: 16 }} />

                <AppSkeleton width={130} height={18} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
