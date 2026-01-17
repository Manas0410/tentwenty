"use client";

import TaskModal from "@/components/modals/TaskModal";
import { useState } from "react";

export default function AddTaskButton({ date }: { date: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="w-full border border-dashed rounded-lg py-2 text-sm text-muted-foreground hover:border-primary hover:text-primary"
      >
        + Add new task
      </button>

      <TaskModal open={open} onClose={() => setOpen(false)} date={date} />
    </>
  );
}
