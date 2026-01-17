import TaskRow from "./TaskRow";
import AddTaskButton from "./AddTaskButton";
import { Task } from "@/types/task";

export default function DaySection({
  date,
  tasks,
}: {
  date: string;
  tasks: Task[];
}) {
  return (
    <div className="grid grid-cols-[80px_1fr] gap-4">
      <div className="text-sm font-medium">
        {new Date(date).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        })}
      </div>

      <div className="space-y-2">
        {tasks.map((task) => (
          <TaskRow key={task.id} task={task} />
        ))}

        <AddTaskButton date={date} />
      </div>
    </div>
  );
}
