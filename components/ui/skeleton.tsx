'use client';

export function TableSkeleton() {
  return (
    <div className="space-y-3 animate-pulse">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="flex items-center gap-4 p-4 bg-primary-900 rounded-lg border border-primary-800">
          <div className="w-10 h-10 bg-primary-800 rounded-full" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-primary-800 rounded w-1/4" />
            <div className="h-3 bg-primary-800 rounded w-1/3" />
          </div>
          <div className="w-24 h-6 bg-primary-800 rounded" />
        </div>
      ))}
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="bg-primary-900 border border-primary-800 rounded-lg p-6 animate-pulse">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-primary-800 rounded-lg" />
        <div className="flex-1 space-y-3">
          <div className="h-4 bg-primary-800 rounded w-1/4" />
          <div className="h-8 bg-primary-800 rounded w-1/3" />
          <div className="h-3 bg-primary-800 rounded w-1/2" />
        </div>
      </div>
    </div>
  );
}

export function StatsCardsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[...Array(4)].map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="w-full h-64 bg-primary-800 rounded-lg" />
      <div className="space-y-4">
        <div className="h-8 bg-primary-800 rounded w-3/4" />
        <div className="h-4 bg-primary-800 rounded w-full" />
        <div className="h-4 bg-primary-800 rounded w-full" />
        <div className="h-4 bg-primary-800 rounded w-2/3" />
      </div>
    </div>
  );
}
