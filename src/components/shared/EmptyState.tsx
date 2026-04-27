import { CalendarX } from "lucide-react";

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-violet-200 bg-violet-50/60 p-6 text-center text-sm text-[#6B7280]">
      <CalendarX className="mx-auto mb-3 h-6 w-6 text-[#7C3AED]" />
      {message}
    </div>
  );
}
