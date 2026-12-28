export interface BusyTask {
  id: number;
  message: string;
}

let tasks: BusyTask[] = [];
let nextTaskId = 1;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

export function subscribeBusy(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getBusyTasks() {
  return tasks;
}

export function startBusy(message = "İşlem yapılıyor..."): () => void {
  const task: BusyTask = { id: nextTaskId++, message };
  tasks = [...tasks, task];
  emit();

  let finished = false;
  return () => {
    if (finished) return;
    finished = true;
    tasks = tasks.filter((item) => item.id !== task.id);
    emit();
  };
}

export async function runWithBusy<T>(message: string, work: () => Promise<T> | T): Promise<T> {
  const finish = startBusy(message);
  try {
    return await work();
  } finally {
    finish();
  }
}
