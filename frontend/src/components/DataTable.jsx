import { useState } from "react";
import { ChevronLeft, ChevronRight, Copy, MoreHorizontal } from "lucide-react";
import Card, { CardHeader } from "./Card";
import LoadingSkeleton from "./LoadingSkeleton";

const PAGE_SIZE = 5;

const statusStyle = {
  Active: "bg-emerald-400/10 text-emerald-300",
  Revoked: "bg-rose-400/10 text-rose-300",
  Expired: "bg-amber-400/10 text-amber-300",
};

export default function DataTable({ keys = [], loading }) {
  const [page, setPage] = useState(1);

  if (loading) {
    return (
      <Card>
        <LoadingSkeleton className="h-4 w-36" />
        {Array.from({ length: 5 }).map((_, i) => (
          <LoadingSkeleton key={i} className="mt-4 h-8 w-full" />
        ))}
      </Card>
    );
  }

  const pageCount = Math.max(1, Math.ceil(keys.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const start = (current - 1) * PAGE_SIZE;
  const rows = keys.slice(start, start + PAGE_SIZE);

  return (
    <Card padded={false} className="col-span-full @5xl:col-span-2">
      <div className="px-5 pt-5 pb-4">
        <CardHeader
          title="Recent API Keys"
          description="Recently created keys"
          action={
            <button className="text-xs font-medium text-secondary hover:text-highlight">
              View all
            </button>
          }
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-xs">
          <thead className="text-[11px] text-text-secondary">
            <tr className="border-y border-card-border">
              {["Name", "Prefix", "Status", "Last used", ""].map((h, i) => (
                <th key={i} className="px-5 py-2.5 font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((item) => (
              <tr
                key={item.id}
                className="border-b border-card-border last:border-0 hover:bg-white/[.02]"
              >
                <td className="px-5 py-3 font-medium text-white">
                  {item.name}
                </td>
                <td className="px-5 py-3">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] text-text-secondary">
                    {item.prefix}
                    <button
                      onClick={() =>
                        navigator.clipboard?.writeText(item.prefix)
                      }
                      aria-label="Copy prefix"
                      className="text-[#777386] hover:text-white"
                    >
                      <Copy size={12} />
                    </button>
                  </span>
                </td>
                <td className="px-5 py-3">
                  <span
                    className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                      statusStyle[item.status] ?? "bg-white/5 text-slate-300"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="px-5 py-3 text-text-secondary">
                  {item.lastUsed}
                </td>
                <td className="px-5 py-3 text-right">
                  <button
                    aria-label="Key actions"
                    className="rounded-md p-1 text-text-secondary hover:bg-white/10 hover:text-white"
                  >
                    <MoreHorizontal size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <footer className="mt-auto flex items-center justify-between border-t border-card-border px-5 py-3">
        <span className="text-[11px] text-text-secondary">
          Showing {keys.length ? start + 1 : 0}–
          {Math.min(start + PAGE_SIZE, keys.length)} of {keys.length}
        </span>
        <div className="flex items-center gap-2">
          <button
            disabled={current === 1}
            onClick={() => setPage(current - 1)}
            aria-label="Previous page"
            className="rounded-md border border-card-border p-1 text-text-secondary enabled:hover:text-white disabled:opacity-40"
          >
            <ChevronLeft size={14} />
          </button>
          <span className="min-w-[40px] text-center text-[11px] tabular-nums text-slate-300">
            {current} / {pageCount}
          </span>
          <button
            disabled={current === pageCount}
            onClick={() => setPage(current + 1)}
            aria-label="Next page"
            className="rounded-md border border-card-border p-1 text-text-secondary enabled:hover:text-white disabled:opacity-40"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </footer>
    </Card>
  );
}
