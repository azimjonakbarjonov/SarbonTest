function Pulse({ className }: { className: string }) {
  return <div className={`bg-gray-200 rounded animate-pulse ${className}`} />;
}

function MobileCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-4 pt-4 pb-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-center gap-1">
            <Pulse className="h-5 w-12" />
            <Pulse className="h-3 w-20" />
          </div>
          <Pulse className="h-3 w-6" />
          <div className="flex flex-col items-center gap-1">
            <Pulse className="h-5 w-12" />
            <Pulse className="h-3 w-20" />
          </div>
        </div>
        <Pulse className="h-5 w-20" />
      </div>
      <div className="mx-4 border-t border-gray-100" />
      <div className="px-4 py-3 flex gap-4">
        <div className="flex-1 flex flex-col gap-2">
          <Pulse className="h-3 w-12" />
          <Pulse className="h-4 w-20" />
          <Pulse className="h-3 w-16" />
        </div>
        <div className="flex-1 flex flex-col gap-2">
          <Pulse className="h-3 w-16" />
          <Pulse className="h-4 w-24" />
          <Pulse className="h-3 w-14" />
        </div>
      </div>
      <div className="mx-4 border-t border-gray-100" />
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Pulse className="w-8 h-8 rounded-full" />
          <div className="flex flex-col gap-1">
            <Pulse className="h-3.5 w-24" />
            <Pulse className="h-3 w-28" />
          </div>
        </div>
        <div className="flex gap-2">
          <Pulse className="w-8 h-8 rounded-full" />
          <Pulse className="w-8 h-8 rounded-full" />
        </div>
      </div>
    </div>
  );
}

function TableRowSkeleton() {
  return (
    <tr className="border-b border-gray-100">
      {Array.from({ length: 7 }).map((_, j) => (
        <td key={j} className="px-4 py-4">
          <div className="flex flex-col gap-2">
            <Pulse className="h-4 w-20" />
            <Pulse className="h-3 w-28" />
          </div>
        </td>
      ))}
    </tr>
  );
}

export default function LoadingSkeleton() {
  return (
    <>
      {/* Mobile cards */}
      <div className="flex flex-col gap-3 lg:hidden">
        {Array.from({ length: 5 }).map((_, i) => (
          <MobileCardSkeleton key={i} />
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden lg:block bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <tbody>
              {Array.from({ length: 8 }).map((_, i) => (
                <TableRowSkeleton key={i} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
