import { useSyncExternalStore } from "react";
import { Spinner } from "@/components/base/spinner/spinner";
import { getBusyTasks, subscribeBusy } from "@/lib/busy";

export function BusyOverlay() {
  const tasks = useSyncExternalStore(subscribeBusy, getBusyTasks, getBusyTasks);
  if (tasks.length === 0) return null;

  const message = tasks[tasks.length - 1].message;

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-busy="true"
      aria-label={message}
      className="fixed inset-0 z-[10000] flex cursor-wait items-center justify-center bg-background-primary-default/20 backdrop-blur-[1px] select-none"
      onContextMenu={(event) => event.preventDefault()}
    >
      <div className="flex cursor-wait items-center gap-3 rounded-2xl border border-separator-border bg-background-primary-default px-5 py-4 shadow-xl">
        <Spinner size="md" aria-label={message} />
        <div>
          <p className="text-body-medium font-semibold text-text-primary">{message}</p>
          <p className="text-caption-2-regular text-text-tertiary">Lütfen bekleyin, işlem tamamlanana kadar sayfayla etkileşim kapalıdır.</p>
        </div>
      </div>
    </div>
  );
}
