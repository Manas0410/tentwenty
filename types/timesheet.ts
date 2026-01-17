export type TimesheetStatus = "completed" | "incomplete" | "missing";

export interface Timesheet {
  id: number;
  week: number;
  dateRange: string;
  hours: number;
  status: TimesheetStatus;
}
