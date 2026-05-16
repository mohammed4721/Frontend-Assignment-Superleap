function SkeletonRow() {
  return (
    <tr className="border-b border-slate-100">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 shrink-0 animate-pulse rounded-full bg-indigo-100" />
          <div className="space-y-2">
            <div className="h-4 w-32 animate-pulse rounded-lg bg-slate-200" />
            <div className="h-3 w-44 animate-pulse rounded-lg bg-slate-100" />
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="h-6 w-20 animate-pulse rounded-full bg-slate-200" />
      </td>
      <td className="px-6 py-4">
        <div className="h-4 w-24 animate-pulse rounded-lg bg-slate-200" />
      </td>
      <td className="px-6 py-4">
        <div className="h-4 w-28 animate-pulse rounded-lg bg-slate-200" />
      </td>
      <td className="px-6 py-4">
        <div className="h-7 w-32 animate-pulse rounded-lg bg-slate-200" />
      </td>
      <td className="px-6 py-4">
        <div className="ml-auto h-8 w-48 animate-pulse rounded-lg bg-slate-200" />
      </td>
    </tr>
  );
}

function FormSkeleton() {
  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-indigo-100 bg-white p-8 shadow-sm">
      <div className="space-y-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="space-y-2">
            <div className="h-4 w-20 animate-pulse rounded bg-slate-200" />
            <div className="h-11 w-full animate-pulse rounded-xl bg-slate-100" />
          </div>
        ))}
        <div className="flex justify-end pt-2">
          <div className="h-11 w-28 animate-pulse rounded-xl bg-indigo-100" />
        </div>
      </div>
    </div>
  );
}

export default function LoadingState({ variant = 'table' }) {
  if (variant === 'form') {
    return (
      <div role="status" aria-live="polite" aria-label="Loading">
        <FormSkeleton />
      </div>
    );
  }

  return (
    <div
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:border-indigo-100"
      role="status"
      aria-live="polite"
      aria-label="Loading leads"
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              {['Lead', 'Status', 'Source', 'Last Updated', 'Progress', 'Actions'].map(
                (col) => (
                  <th
                    key={col}
                    className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500"
                  >
                    {col}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonRow key={i} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
