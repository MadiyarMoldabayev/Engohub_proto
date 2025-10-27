import { AppSkeleton } from "@/shared/components";

export default function ProjectsListSkeleton() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl lg:mx-0 mb-10">
          <AppSkeleton width={240} height={30} />
          <AppSkeleton width={400} height={20} style={{ marginTop: 12 }} />
        </div>

        <div className="mt-10 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-md p-8 border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <AppSkeleton width={80} height={24} borderRadius={12} />
                <AppSkeleton width={60} height={20} />
              </div>

              <AppSkeleton height={22} width="70%" style={{ marginBottom: 8 }} />
              <AppSkeleton height={16} width="50%" style={{ marginBottom: 12 }} />
              <AppSkeleton count={2} height={14} style={{ marginBottom: 6 }} />

              <div className="mt-4">
                <AppSkeleton width={120} height={18} style={{ marginBottom: 8 }} />
                <AppSkeleton count={3} height={14} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
