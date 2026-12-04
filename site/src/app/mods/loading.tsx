export default function ModsLoading() {
  return (
    <div className="mx-auto w-full max-w-[1440px] animate-pulse space-y-4 px-4 py-6 sm:px-6 lg:px-8">
      {/* Graph Hero Skeleton */}
      <div className="mode-card grid min-h-[360px] grid-cols-1 border border-rule bg-surface min-[1100px]:grid-cols-[5fr_7fr]">
        <div className="space-y-4 p-8">
          <div className="h-4 w-44 rounded-sm bg-surface-alt" />
          <div className="h-10 w-3/4 rounded-sm bg-surface-alt" />
          <div className="h-16 w-full rounded-sm bg-surface-alt" />
          <div className="flex gap-4 pt-2">
            <div className="h-9 w-28 rounded-sm bg-surface-alt" />
            <div className="h-9 w-28 rounded-sm bg-surface-alt" />
          </div>
        </div>
        <div className="border-t border-rule bg-surface-alt/45 min-[1100px]:border-l min-[1100px]:border-t-0" />
      </div>

      {/* Carousel & Toolbar Skeleton */}
      <div className="mode-card h-52 border border-rule bg-surface" />
      <div className="mode-card h-16 border border-rule bg-surface" />

      {/* Sidebar + Signature Cards Grid Skeleton */}
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <div className="hidden h-96 border border-rule bg-surface lg:block" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 9 }).map((_, idx) => (
            <div key={idx} className="mode-card h-64 border border-rule bg-surface p-4">
              <div className="flex items-center justify-between border-b border-rule/60 pb-2">
                <div className="h-3 w-20 rounded-sm bg-surface-alt" />
                <div className="h-3 w-12 rounded-sm bg-surface-alt" />
              </div>
              <div className="mt-3 flex items-start gap-3">
                <div className="h-12 w-12 rounded-sm bg-surface-alt" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-3/4 rounded-sm bg-surface-alt" />
                  <div className="h-3 w-1/3 rounded-sm bg-surface-alt" />
                </div>
              </div>
              <div className="mt-4 h-3 w-full rounded-sm bg-surface-alt" />
              <div className="mt-2 h-3 w-5/6 rounded-sm bg-surface-alt" />
              <div className="mt-6 h-5 w-full rounded-sm bg-surface-alt/70" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
