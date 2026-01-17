"use client";

import { Task } from "@/types/task";
import { useState } from "react";
import DaySection from "./Daysection";

const mockTasks: Task[] = [
  {
    id: "1",
    date: "2024-01-21",
    project: "Project Name",
    type: "Development",
    description: "Homepage Development",
    hours: 4,
  },
  {
    id: "2",
    date: "2024-01-21",
    project: "Project Name",
    type: "Development",
    description: "Homepage Development",
    hours: 4,
  },
];

export default function WeeklyTimesheet() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);

  const groupedByDate = tasks.reduce<Record<string, Task[]>>((acc, task) => {
    acc[task.date] = acc[task.date] || [];
    acc[task.date].push(task);
    return acc;
  }, {});

  return (
    <div className="bg-white border rounded-xl p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-lg font-semibold">This week’s timesheet</h2>
          <p className="text-sm text-muted-foreground">21 – 26 January, 2024</p>
        </div>

        <div className="text-sm">
          <div className="text-right font-medium">20/40 hrs</div>
          <div className="w-40 h-2 bg-muted rounded mt-1">
            <div className="h-2 bg-primary rounded w-1/2" />
          </div>
        </div>
      </div>

      {/* Days */}
      <div className="space-y-6">
        {Object.entries(groupedByDate).map(([date, dayTasks]) => (
          <DaySection key={date} date={date} tasks={dayTasks} />
        ))}
      </div>
    </div>
  );
}
