export default function HomeLoading() {
  return (
    <div className="mx-auto w-full max-w-[1440px] animate-pulse space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mode-card grid min-h-[380px] grid-cols-1 gap-6 border border-rule bg-surface p-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div className="h-5 w-40 rounded-sm bg-surface-alt" />
          <div className="h-14 w-3/4 rounded-sm bg-surface-alt" />
          <div className="h-16 w-full rounded-sm bg-surface-alt" />
          <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-16 rounded-sm bg-surface-alt" />
            ))}
          </div>
        </div>
        <div className="min-h-[260px] rounded-sm border border-rule bg-surface-alt/50 lg:col-span-6" />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="mode-card h-56 border border-rule bg-surface p-5">
            <div className="h-4 w-28 rounded-sm bg-surface-alt" />
            <div className="mt-3 h-7 w-2/3 rounded-sm bg-surface-alt" />
            <div className="mt-4 h-20 w-full rounded-sm bg-surface-alt/70" />
          </div>
        ))}
      </div>
    </div>
  );
}
